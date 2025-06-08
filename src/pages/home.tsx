import Header from "@/components/header";
import Hero from "@/components/hero";

export default function Example() {
	return (
		<div className="min-h-dvh bg-white flex flex-col justify-start items-center">
			<div className="h-1.5 w-full bg-blue-900"></div>
			<Header />
			<Hero />
		</div>
	);
}
