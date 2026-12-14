import { eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { NewBookingForm } from "./NewBookingForm";

export const metadata = { title: "New booking" };

export default async function NewBookingPage() {
  const staff = await db().select({ id: users.id, name: users.name }).from(users).where(eq(users.active, true));
  return (
    <>
      <Link className="adm-back" href="/admin/bookings">← All bookings</Link>
      <div className="adm-h">
        <div><h1>New booking</h1><p>Add a walk-in or phone booking. It gets a reference and appears with online bookings.</p></div>
      </div>
      <NewBookingForm staff={staff} />
    </>
  );
}
