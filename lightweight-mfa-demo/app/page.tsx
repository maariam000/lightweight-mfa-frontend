import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center ">
      <Link href={"/register"}>
        Welcome to Light weight MFA Project! You're In!!
      </Link>
    </div>
  );
}
