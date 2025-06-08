import Accordion from "@/components/accordion";
import type { SingleQuestionProps } from "@/components/accordion";
import Header from "@/components/header";
import Hero from "@/pages/home/hero";

const data: SingleQuestionProps[] = [
	{
		question: "What is Material Tailwind?",
		answer: "Material Tailwind is a framework that enhances Tailwind CSS with additional styles and components.",
	},
	{
		question: "Is Tailwind customizable?",
		answer: "Yes, Tailwind is fully customizable through its config file.",
	},
	{
		question: "Can I use Tailwind with React?",
		answer: "Absolutely. Tailwind works seamlessly with React and other frameworks.",
	},
	{
		question: "What are utility classes?",
		answer: "Utility classes are single-purpose classes used to style elements directly in your markup.",
	},
	{
		question: "What are utility classes?",
		answer: "Utility classes are single-purpose classes used to style elements directly in your markup.",
	},
	{
		question: "What are utility classes?",
		answer: "Utility classes are single-purpose classes used to style elements directly in your markup.",
	},
	{
		question: "What are utility classes?",
		answer: "Utility classes are single-purpose classes used to style elements directly in your markup.",
	},
	{
		question: "What are utility classes?",
		answer: "Utility classes are single-purpose classes used to style elements directly in your markup.",
	},
];

export default function Example() {
	return (
		<div className="min-h-dvh bg-white flex flex-col justify-start items-center relative">
			<div className="h-1.5 w-full bg-blue-900"></div>
			<Header />
			<Hero />
			<Accordion questions={data} />
		</div>
	);
}
