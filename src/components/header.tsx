import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import miner from "/miners.png";

const navigation = [
	{ name: "Home", href: "/" },
	{ name: "Faqs", href: "#faqs" },
	{ name: "Contact Us", href: "#contact" },
];

export default function Header() {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	return (
		<header className="absolute inset-x-0 top-0 z-50">
			<nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8">
				<div className="flex lg:flex-1">
					<a href="/" className="-m-1.5 p-1.5">
						<span className="sr-only">Your Company</span>
						<img alt="miner text" src={miner} className="h-8 w-auto" />
					</a>
				</div>
				<div className="flex lg:hidden">
					<button
						type="button"
						onClick={() => setMobileMenuOpen(true)}
						className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-[#E0E0E0]"
					>
						<span className="sr-only">Open main menu</span>
						<Bars3Icon aria-hidden="true" className="size-6" />
					</button>
				</div>
				<div className="hidden lg:flex lg:gap-x-12">
					{navigation.map((item) => (
						<a key={item.name} href={item.href} className="group relative text-sm/6 hover:-skew-2 duration-300 font-semibold text-[#E0E0E0]">
							{item.name}
							<span className="pointer-events-none absolute left-1/2 bottom-0 h-[2px] w-0 -translate-x-1/2 translate-y-[2px] transform bg-[#E0E0E0] z-20 opacity-0 transition-all duration-300 group-hover:w-full group-hover:opacity-100"></span>
						</a>
					))}
				</div>
			</nav>
			<Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
				<div className="fixed inset-0 z-50" />
				<DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-[#121212] px-6 py-4.5 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10 top-1.5">
					<div className="flex items-center justify-between">
						<a href="/" className="-m-1.5 p-1.5">
							<img alt="miner text" src={miner} className="h-8 w-auto" />
						</a>
						<button type="button" onClick={() => setMobileMenuOpen(false)} className="-m-2.5 rounded-md p-2.5 text-[#E0E0E0]">
							<span className="sr-only">Close menu</span>
							<XMarkIcon aria-hidden="true" className="size-6" />
						</button>
					</div>
					<div className="mt-6 flow-root">
						<div className="-my-6 divide-y divide-gray-500/10">
							<div className="space-y-2 py-6">
								{navigation.map((item) => (
									<a
										key={item.name}
										href={item.href}
										className="-mx-3 block rounded-lg px-3 py-2 text-base/7 hover:-skew-2 duration-300 font-semibold text-[#E0E0E0] hover:bg-gray-50"
									>
										{item.name}
									</a>
								))}
							</div>
						</div>
					</div>
				</DialogPanel>
			</Dialog>
		</header>
	);
}
