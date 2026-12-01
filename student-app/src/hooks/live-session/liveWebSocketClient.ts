import { SessionState } from "../../types";
import { getWebSocketUrl } from "../../utils/apiConfig";

export interface LiveWsConnectionParams {
  grade?: string;
  board?: string;
  mediumOfLearning?: string;
  studentName?: string;
  subject?: string;
  activeTopicIndex?: number;
  sessionId?: string | null;
  mode?: string;
  topicTitle?: string;
}

export interface LiveWsCallbacks {
  onMessage: (event: MessageEvent) => void;
  onStateChange: (state: SessionState) => void;
  onToast: (message: string, type: "info" | "success" | "error") => void;
  onFatalDisconnect: () => void;
  onSocketCreated?: (ws: WebSocket) => void;
}

export class LiveWebSocketClient {
  private ws: WebSocket | null = null;
  private pingInterval: any = null;
  private reconnectTimer: any = null;
  private reconnectAttempts = 0;
  private isManualDisconnect = false;
  private readonly maxReconnectAttempts = 5;

  constructor(
    private getParams: () => LiveWsConnectionParams,
    private callbacks: LiveWsCallbacks
  ) {}

  public get socket(): WebSocket | null {
    return this.ws;
  }

  public get isOpen(): boolean {
    return !!this.ws && this.ws.readyState === WebSocket.OPEN;
  }

  public connect(): WebSocket | null {
    this.isManualDisconnect = false;
    this.reconnectAttempts = 0;
    this.clearTimers();
    return this.openSocket();
  }

  private openSocket(): WebSocket | null {
    const params = new URLSearchParams();
    const currentParams = this.getParams();

    if (currentParams.grade) params.append("grade", currentParams.grade);
    if (currentParams.board) params.append("board", currentParams.board);
    if (currentParams.mediumOfLearning) params.append("mediumOfLearning", currentParams.mediumOfLearning);
    if (currentParams.studentName) params.append("studentName", currentParams.studentName);
    if (currentParams.subject) params.append("subject", currentParams.subject);
    if (typeof currentParams.activeTopicIndex === "number") {
      params.append("activeTopicIndex", String(currentParams.activeTopicIndex));
    }
    if (currentParams.sessionId) {
      params.append("sessionId", currentParams.sessionId);
    }
    if (currentParams.mode) {
      params.append("mode", currentParams.mode);
    }
    if (currentParams.topicTitle) {
      params.append("topic", currentParams.topicTitle);
    }

    const wsEndpoint = `/api/live?${params.toString()}`;
    let ws: WebSocket;

    try {
      ws = new WebSocket(getWebSocketUrl(wsEndpoint));
    } catch (createErr) {
      console.warn("[LiveWebSocketClient] Failed creating WebSocket instance:", createErr);
      this.scheduleReconnect();
      return null;
    }

    this.ws = ws;
    this.callbacks.onSocketCreated?.(ws);

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === "ready") {
          const wasReconnecting = this.reconnectAttempts > 0;
          this.reconnectAttempts = 0;
          this.callbacks.onStateChange("idle");

          if (wasReconnecting) {
            this.callbacks.onToast("Voice connection restored! Continuing class seamlessly. 📚✨", "success");
            // Auto re-synchronize active topic index with Gemini Live
            const paramsNow = this.getParams();
            if (typeof paramsNow.activeTopicIndex === "number") {
              this.send(JSON.stringify({ type: "syncActiveTopic", activeTopicIndex: paramsNow.activeTopicIndex }));
            }
          } else {
            this.callbacks.onToast("Cherry's online! Start talking whenever you're ready. 😘", "success");
          }
        }
      } catch (_) {}
      this.callbacks.onMessage(event);
    };

    ws.onclose = () => {
      this.clearPing();
      if (this.isManualDisconnect) return;
      this.scheduleReconnect();
    };

    ws.onerror = () => {
      console.warn("[LiveWebSocketClient] WebSocket network jitter encountered.");
    };

    this.pingInterval = setInterval(() => {
      if (this.isOpen) {
        this.send(JSON.stringify({ type: "ping" }));
      }
    }, 15000);

    return ws;
  }

  private scheduleReconnect(): void {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts += 1;
      const attempt = this.reconnectAttempts;
      this.callbacks.onStateChange("connecting");
      this.callbacks.onToast(
        `Live voice interrupted. Reconnecting to Cherry Ma'am (${attempt}/${this.maxReconnectAttempts})... 🔄`,
        "info"
      );
      const delay = Math.min(1000 * Math.pow(1.5, attempt), 5000);
      this.reconnectTimer = setTimeout(() => {
        if (!this.isManualDisconnect) {
          this.openSocket();
        }
      }, delay);
    } else {
      this.callbacks.onStateChange("error");
      this.callbacks.onToast("Voice connection paused. Tap the mic button to resume your class.", "error");
      this.callbacks.onFatalDisconnect();
    }
  }

  public send(payload: string): boolean {
    if (this.isOpen) {
      this.ws!.send(payload);
      return true;
    }
    return false;
  }

  public disconnect(): void {
    this.isManualDisconnect = true;
    this.reconnectAttempts = 0;
    this.clearTimers();
    if (this.ws) {
      try {
        this.ws.close();
      } catch (_) {}
      this.ws = null;
    }
  }

  private clearPing(): void {
    if (this.pingInterval) {
      clearInterval(this.pingInterval);
      this.pingInterval = null;
    }
  }

  private clearTimers(): void {
    this.clearPing();
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }
}
