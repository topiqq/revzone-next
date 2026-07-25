import { getSession } from "@/lib/auth";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import KalkulatorForm from "./KalkulatorForm";

export default async function KalkulatorKreditPage() {
  const session = await getSession();

  return (
    <>
      <Navbar session={session} />
      <KalkulatorForm />
      <Footer />
    </>
  );
}
