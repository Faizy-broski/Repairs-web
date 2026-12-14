import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { toggleUserAction } from "../../actions";
import { getAdmin } from "../../session";
import { fmt } from "../StatusBadge";
import { NewUserForm, PasswordForm } from "./Forms";

export const metadata = { title: "Staff" };

export default async function UsersPage() {
  const me = await getAdmin("admin");
  const list = await db()
    .select({ id: users.id, name: users.name, email: users.email, role: users.role, active: users.active, createdAt: users.createdAt })
    .from(users)
    .orderBy(asc(users.createdAt));
  return (
    <>
      <div className="adm-h"><div><h1>Staff</h1><p>People who can sign in to the admin panel</p></div></div>
      <div className="adm-grid2">
        <div className="adm-card">
          <div className="adm-scroll">
            <table className="adm-table">
              <thead><tr><th>Name</th><th>Role</th><th>Status</th><th>Added</th><th /></tr></thead>
              <tbody>
                {list.map((u) => (
                  <tr key={u.id}>
                    <td>{u.name}<small>{u.email}</small></td>
                    <td style={{ textTransform: "capitalize" }}>{u.role}</td>
                    <td>{u.active ? <span className="badge ready">Active</span> : <span className="badge cancelled">Disabled</span>}</td>
                    <td>{fmt(u.createdAt, false)}</td>
                    <td>
                      {u.id !== me.id && (
                        <form action={toggleUserAction}>
                          <input type="hidden" name="id" value={u.id} />
                          <button className={`adm-btn ${u.active ? "danger" : "ghost"}`} type="submit">{u.active ? "Disable" : "Enable"}</button>
                        </form>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="adm-stack">
          <div className="adm-card"><h2>Add staff member</h2><NewUserForm /></div>
          <div className="adm-card"><h2>Change my password</h2><PasswordForm /></div>
        </div>
      </div>
    </>
  );
}
