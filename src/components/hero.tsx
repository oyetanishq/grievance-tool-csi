import GridWrapper from "@/components/grid-wrapper";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

export default function Hero() {
	return (
		<div className="relative w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] top-24">
			<div aria-hidden="true" className="absolute inset-x-0 -top-40  transform-gpu overflow-hidden blur-3xl sm:-top-80">
				<div
					style={{
						clipPath:
							"polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
					}}
					className="relative left-[calc(50%-11rem)] aspect-1155/678 w-144.5 -translate-x-1/2 rotate-30 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-288.75"
				/>
			</div>
			<GridWrapper>
				<div className="w-full flex flex-col gap-3 justify-center items-start px-3 py-10 sm:px-6 sm:py-14">
					<div className="px-2 py-1 border-2 border-blue-900 text-blue-900 rounded-full font-semibold text-xs sm:text-sm hover:-skew-2 duration-300 cursor-pointer">
						FAQs
					</div>
					<h1 className="text-blue-900 font-semibold text-[clamp(2rem,3vw+1rem,3.75rem)]">What can we help you find?</h1>
					<div className="max-w-52 sm:max-w-64 md:max-w-72 h-10 w-full flex justify-start items-center px-2 py-1 border-2 border-blue-900 text-blue-900 rounded-full font-semibold text-xs sm:text-sm">
						<MagnifyingGlassIcon className="size-5 stroke-2" />
						<input type="text" className="flex-1 h-full pl-1 outline-none" placeholder="Search" />
					</div>
				</div>
			</GridWrapper>
			<div aria-hidden="true" className="absolute inset-x-0 z-10 transform-gpu overflow-hidden blur-3xl top-1/2">
				<div
					style={{
						clipPath:
							"polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
					}}
					className="relative left-[calc(50%+3rem)] aspect-1155/678 w-144.5 -translate-x-1/2 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%+36rem)] sm:w-288.75"
				/>
			</div>
		</div>
	);
}
