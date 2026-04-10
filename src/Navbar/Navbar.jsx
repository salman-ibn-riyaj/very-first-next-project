'use client'
import Link from "next/link";
import navIcon from "../assets/images/logo.png";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { usePathname } from "next/navigation";

const Navbar = () => {

    const pathName = usePathname();

  return (
    <nav className="flex justify-between items-center p-2 shadow">
      <div className="flex gap-1 items-center">
        <Image src={navIcon} alt="navIcon" className="h-12.5 w-auto"></Image>
        <h2 className="text-purple-500 font-medium">HERO.IO</h2>
      </div>

      <ul className="flex gap-4">
        <li>
          <Link href="/" className={pathName==='/'? 'text-purple-500 underline':''}>Home</Link>
        </li>
        <li>
          <Link href="/apps" className={pathName==='/apps'? 'text-purple-500 underline':''}>Apps</Link>
        </li>
        <li>
          <Link href="/installation" className={pathName==='/installation'? 'text-purple-500 underline':''}>Installation</Link>
        </li>
        <li>
          <Link href="/rechart" className={pathName==='/rechart'? 'text-purple-500 underline':''}>Dashboard</Link>
        </li>
      </ul>

      <button className="btn bg-purple-500 text-white">
        <FaGithub />
        Contribute
      </button>
    </nav>
  );
};

export default Navbar;
