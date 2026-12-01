/**
 * AdminNoticeManager.tsx
 * Admin Monetization, Pricing & Commission Domain (<200 LOC)
 */
import React, { useState, useEffect } from "react";
import {
  publishSystemNotice,
  unpublishSystemNotice,
  subscribeToActiveNotice,
  fetchNoticeHistory,
} from "../../../services/noticeService";
import { SystemNotice, NoticePriority } from "../../../types";
import { AdminNoticeBroadcastForm } from "../../../components/admin/noticeManager/AdminNoticeBroadcastForm";
import { AdminNoticeLivePreview } from "../../../components/admin/noticeManager/AdminNoticeLivePreview";
import { AdminNoticeHistory } from "../../../components/admin/noticeManager/AdminNoticeHistory";
import { AdminNoticeManagerProps } from "./types";

export const AdminNoticeManager: React.FC<AdminNoticeManagerProps> = ({
  adminEmail = "onlinework0876@gmail.com",
}) => {
  const [activeNotice, setActiveNotice] = useState<SystemNotice | null>(null);
  const [history, setHistory] = useState<SystemNotice[]>([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState<NoticePriority>("info");
  const [actionText, setActionText] = useState("");
  const [actionLink, setActionLink] = useState("");
  const [isPublishing, setIsPublishing] = useState(false);
  const [isUnpublishing, setIsUnpublishing] = useState(false);
  const [actionStatus, setActionStatus] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(true);

  // Subscribe to live active notice and history from Firestore
  useEffect(() => {
    fetchNoticeHistory().then(setHistory);

    const unsubscribe = subscribeToActiveNotice((notice) => {
      setActiveNotice(notice);
      if (notice && (notice.isActive || notice.active)) {
        setTitle(notice.title);
        setMessage(notice.message);
        setPriority(notice.priority);
        setActionText(notice.actionText || "");
        setActionLink(notice.actionLink || "");
      }
    });
    return () => unsubscribe();
  }, []);

  const handleSelectPastNotice = (past: SystemNotice) => {
    setTitle(past.title || "");
    setMessage(past.message || "");
    setPriority(past.priority || "info");
    setActionText(past.actionText || past.linkText || "");
    setActionLink(past.actionLink || past.linkUrl || "");
    setIsFormOpen(true);
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setIsPublishing(true);
    setActionStatus(null);
    try {
      await publishSystemNotice({
        title: title.trim() || "Announcement",
        message: message.trim(),
        priority,
        actionText: actionText.trim() || undefined,
        actionLink: actionLink.trim() || undefined,
        publishedBy: adminEmail,
      });
      fetchNoticeHistory().then(setHistory);
      setActionStatus("Notice broadcasted successfully to all students!");
      setTimeout(() => setActionStatus(null), 4000);
    } catch (err: any) {
      console.error("Notice publish error:", err);
      setActionStatus(`Publish failed: ${err.message || "Network error"}`);
    } finally {
      setIsPublishing(false);
    }
  };

  const handleUnpublish = async () => {
    setIsUnpublishing(true);
    setActionStatus(null);
    try {
      await unpublishSystemNotice();
      setActiveNotice(null);
      setTitle("");
      setMessage("");
      setActionText("");
      setActionLink("");
      setActionStatus("Notice successfully removed from all screens.");
      setTimeout(() => setActionStatus(null), 3500);
    } catch (err: any) {
      console.error("Notice unpublish error:", err);
      setActionStatus(`Remove failed: ${err.message || "Network error"}`);
    } finally {
      setIsUnpublishing(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-4">
      {/* Broadcast Form Component */}
      <AdminNoticeBroadcastForm
        isFormOpen={isFormOpen}
        setIsFormOpen={setIsFormOpen}
        activeNotice={activeNotice}
        title={title}
        setTitle={setTitle}
        message={message}
        setMessage={setMessage}
        priority={priority}
        setPriority={setPriority}
        actionText={actionText}
        setActionText={setActionText}
        actionLink={actionLink}
        setActionLink={setActionLink}
        isPublishing={isPublishing}
        isUnpublishing={isUnpublishing}
        actionStatus={actionStatus}
        handlePublish={handlePublish}
        handleUnpublish={handleUnpublish}
      />

      {/* Live Notice Preview (shows how students see it) */}
      {activeNotice && (
        <AdminNoticeLivePreview
          message={message}
          title={title}
          priority={priority}
          actionText={actionText}
          actionLink={actionLink}
          activeNotice={activeNotice}
          isUnpublishing={isUnpublishing}
          onUnpublish={handleUnpublish}
        />
      )}

      {/* Broadcast History */}
      <AdminNoticeHistory history={history} onSelectNotice={handleSelectPastNotice} />
    </div>
  );
};

export default AdminNoticeManager;
