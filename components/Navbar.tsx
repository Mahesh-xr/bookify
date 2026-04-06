"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { SignedIn, SignedOut, SignInButton, UserButton, useUser } from "@clerk/nextjs";
const Navbar = () => {
  const pathName = usePathname();
  const {user} = useUser();
  const navItems = [
    {
      label: "Library",
      href: "/",
    },
    {
      label: "Add New",
      href: "/books/new",
    },
  ];

  return (
    <div>
      <header className="w-full fixed bg-(--bg-primary) z-50">
        <div className="wrapper navbar-height py-4 flex justify-between items-center">
          <Link className="flex gap-0.5 items-center" href="/">
            <Image
              src="/assets/logo.png"
              alt="Bookify Logo"
              width={42}
              height={26}
            />

            <span className="logo-text">Bookified</span>
          </Link>

          <nav className="w-fit flex gap-7.5 items-center">
            {navItems.map(({ label, href }, index) => {
              const active = href === pathName;
              return (
                <Link
                  key={index}

                  href={href}
                  className={cn(
                    "nav-link-base",
                    active ? "nav-link-active" : "text-black hover:opacity-70",
                  )}
                >
                  {label}
                </Link>
              );
            })}
          <div className="flex gap-7.5 items-center">
            <SignedOut>
              <SignInButton mode="modal" />
            </SignedOut>
            <SignedIn>

              <UserButton />
              <div >
               {user&& <Link href="/subscriptions">{user.firstName}</Link>}
              
              </div>
            </SignedIn>
          </div>
          </nav>
        </div>
      </header>
    </div>
  );
};

export default Navbar;
