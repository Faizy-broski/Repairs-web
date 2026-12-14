import "server-only";
import { redirect } from "next/navigation";
import { requireUser } from "@/auth";

/** For admin pages: the current active user, or a redirect to the login page. */
export async function getAdmin(role?: "admin") {
  try {
    return await requireUser(role);
  } catch (e) {
    if ((e as Error).message === "Forbidden") redirect("/admin");
    redirect("/admin/login");
  }
}
