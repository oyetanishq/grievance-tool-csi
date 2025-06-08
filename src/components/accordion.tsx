import { useState } from "react";

export interface Question {
	question: string;
	answer: string;
}

export interface SingleQuestionProps extends Question {
	isLast: boolean;
}

export function SingleQuestion({ question, answer, isLast }: SingleQuestionProps) {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div className={`border-blue-800 border-b`}>
			<button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center text-slate-800 cursor-pointer py-6">
				<span className="text-xs sm:text-sm font-semibold text-blue-900">{question}</span>
				<span className={`text-slate-800 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
					<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="w-4 h-4">
						<path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
					</svg>
				</span>
			</button>
			<div className={`overflow-hidden transition-all duration-400 ease-in-out ${isOpen ? "max-h-40 -mt-4" : "max-h-0"}`}>
				<div className="pb-5 text-sm text-blue-900/70">{answer}</div>
			</div>
		</div>
	);
}

export interface AccordionProps {
	questions: Question[];
}

export default function Accordion({ questions }: AccordionProps) {
	const half = Math.ceil(questions.length / 2);
	const firstHalf = questions.slice(0, half);
	const secondHalf = questions.slice(half);

	return (
		<section className="flex flex-col md:flex-row gap-4 md:gap-[3rem] w-[calc(100%-3rem)] sm:w-[calc(100%-6rem)] mt-12 z-20">
			<div className="flex flex-col md:w-1/2 border-t border-blue-800">
				{firstHalf.map((item, idx) => (
					<SingleQuestion key={idx} isLast={idx === firstHalf.length - 1} question={item.question} answer={item.answer} />
				))}
			</div>
			<div className="flex flex-col md:w-1/2 md:border-t md:border-blue-800 -mt-3 md:mt-0">
				{secondHalf.map((item, idx) => (
					<SingleQuestion key={idx} isLast={idx === secondHalf.length - 1} question={item.question} answer={item.answer} />
				))}
			</div>
		</section>
	);
}
