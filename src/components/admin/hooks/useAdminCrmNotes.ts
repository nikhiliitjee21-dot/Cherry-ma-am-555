/**
 * useAdminCrmNotes.ts
 * Dedicated hook for Admin CRM notes and follow-ups (< 80 LOC)
 */
import { useState, useEffect, useCallback } from "react";
import { StudentCrmNote, CrmNoteTag, CrmNotePriority } from "../../../types";
import {
  subscribeToStudentCrmNotes,
  addStudentCrmNote,
  deleteStudentCrmNote,
} from "../../../services/studentCrmNotesService";

export function useAdminCrmNotes(studentId?: string, currentUser?: any) {
  const [notes, setNotes] = useState<StudentCrmNote[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!studentId) {
      setNotes([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const unsub = subscribeToStudentCrmNotes(studentId, (list) => {
      setNotes(list);
      setIsLoading(false);
    });

    return () => unsub();
  }, [studentId]);

  const handleAddNote = useCallback(
    async (params: {
      studentName?: string;
      tag: CrmNoteTag;
      content: string;
      priority?: CrmNotePriority;
      followUpDate?: string;
    }) => {
      if (!studentId) return;
      await addStudentCrmNote({
        studentId,
        studentName: params.studentName,
        tag: params.tag,
        content: params.content,
        priority: params.priority,
        followUpDate: params.followUpDate,
        authorEmail: currentUser?.email || "Admin",
        authorName: currentUser?.displayName || "Administrator",
      });
    },
    [studentId, currentUser]
  );

  const handleDeleteNote = useCallback(async (noteId: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
    await deleteStudentCrmNote(noteId);
  }, []);

  return {
    notes,
    isLoading,
    addNote: handleAddNote,
    deleteNote: handleDeleteNote,
  };
}
