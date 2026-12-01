import { redirect } from "next/navigation";

/** Old / alternate path — keep working by sending visitors to /ie. */
export default function IrelandRedirectPage() {
  redirect("/ie");
}
