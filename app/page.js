import Header from "./sections/Header";
import Footer from "./sections/Footer";
import { Button } from "@/components/ui/button";
import { redirect } from 'next/navigation';
export default function Home() {
  redirect('/sections/pages/home/');
  return (
    <>
    <Header />
        <Button>Click me</Button>
    <Footer />
    </>
  );
}
