import { invitation, type MenuItem } from "@/src/content/invitation";

export function getNextSection(currentId: string): MenuItem | null {
  const index = invitation.menu.findIndex((item) => item.id === currentId);
  if (index === -1 || index === invitation.menu.length - 1) return null;
  return invitation.menu[index + 1];
}
