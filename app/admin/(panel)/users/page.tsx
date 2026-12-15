import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { deleteUserAction, toggleUserAction } from "../../actions";
import { ActionButton } from "../../ui/ActionButton";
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
                    <td style={{ whiteSpace: "nowrap" }}>{fmt(u.createdAt, false)}</td>
                    <td>
                      {u.id !== me.id && (
                        <div className="adm-row-act">
                          <ActionButton
                            action={toggleUserAction}
                            fields={{ id: u.id }}
                            className={`adm-btn sm ${u.active ? "danger" : "ghost"}`}
                            done={`${u.name} ${u.active ? "disabled. They can no longer sign in." : "enabled."}`}
                          >
                            {u.active ? "Disable" : "Enable"}
                          </ActionButton>
                          <ActionButton
                            action={deleteUserAction}
                            fields={{ id: u.id }}
                            className="adm-btn sm danger"
                            done={`${u.name} deleted.`}
                            confirm={{ title: "Delete staff member?", message: <><b>{u.name}</b> ({u.email}) will be removed and can no longer sign in. Their bookings stay. This can&apos;t be undone.</>, confirmLabel: "Delete" }}
                          >
                            Delete
                          </ActionButton>
                        </div>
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
