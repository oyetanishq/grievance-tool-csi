import Accordion from "@/components/accordion";
import type { Question } from "@/components/accordion";
import Header from "@/components/header";
import Hero from "@/pages/home/hero";
import Contact from "@/pages/home/contact";
import Emails from "./emails";

const data: Question[] = [
	{
		question: "What is this Grievance Tool for?",
		answer: "This tool allows users to report issues, concerns, or complaints through a simple form or chatbot-style interface.",
	},
	{
		question: "Is my submission anonymous?",
		answer: "This is a demo tool. In a real scenario, anonymity can be preserved based on system design.",
	},
	{
		question: "Is any data actually stored or sent?",
		answer: "No. This version is for demonstration only. No data is saved or transmitted.",
	},
	{
		question: "Can I submit multiple grievances?",
		answer: "Yes, feel free to simulate multiple submissions to see how the tool works.",
	},
	{
		question: "Can this tool help prevent environmental violations?",
		answer: "Yes! In a real implementation, flagged reports could alert authorities to take preventive or corrective actions.",
	},
	{
		question: "Is this tool inclusive for all communities?",
		answer: "Yes, the goal is to offer everyone, especially marginalized voices, a way to be heard.",
	},
	{
		question: "How does this align with the UN's SDGs?",
		answer: "The tool contributes to SDG 11 (sustainable communities) and SDG 16 (strong institutions).",
	},
	{
		question: "Where can I learn more about sustainability initiatives?",
		answer: "Visit the Sustainable Development section in the navigation bar for links and resources.",
	},
];

export default function Home() {
	return (
		<div className="min-h-dvh bg-[#121212] flex flex-col justify-start items-center relative">
			<div className="h-1.5 w-full bg-[#50310d]"></div>
			<Header />
			<Contact classNames="w-[calc(100%-3rem)] sm:w-[calc(100%-6rem)] my-12" />
			<Hero />
			<Accordion questions={data} classNames="w-[calc(100%-3rem)] sm:w-[calc(100%-6rem)] mt-12" id="faqs" />
			<Emails />
			<div className="h-16 w-full bg-[#50310d] flex justify-center items-center">
				<p className="text-gray-100 text-xs sm:text-sm">Copyright © 2025 All rights reserved</p>
			</div>
		</div>
	);
}
