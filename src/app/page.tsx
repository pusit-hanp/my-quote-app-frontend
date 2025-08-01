import { redirect } from "next/navigation";

export default function HomePage() {
  // For now, redirect to login by default
  // Later, you'd check for authentication token here
  redirect("/login");
}
