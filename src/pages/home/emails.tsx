import GridWrapper from "@/components/grid-wrapper";

export default function Emails() {
	return (
		<>
			<h1 className="text-[#E0E0E0] font-semibold text-[clamp(1.5rem,3vw+1rem,3rem)] translate-y-1/2 italic mt-24 z-10">Want to tell something?</h1>

			<GridWrapper>
				<div className="w-full flex flex-col gap-4 md:gap-0 md:flex-row justify-around items-center py-4 md:py-10 my-6">
					<div className="md:max-w-56">
						<h1 className="text-[#E0E0E0] text-xl">General Questions & Feedback</h1>
						<h6 className="mt-1 md:mt-7 px-1.5 rounded-sm w-fit text-gray-700 bg-purple-200/65">ask@sustainvoice.org</h6>
					</div>
					<div className="md:max-w-56">
						<h1 className="text-[#E0E0E0] text-xl">Grievance Reporting Help</h1>
						<h6 className="mt-1 md:mt-7 px-1.5 rounded-sm w-fit text-gray-700 bg-purple-200/65">grievance.support@sustainvoice.org</h6>
					</div>
					<div className="md:max-w-56">
						<h1 className="text-[#E0E0E0] text-xl">Sustainability & SDG Inquiries</h1>
						<h6 className="mt-1 md:mt-7 px-1.5 rounded-sm w-fit text-gray-700 bg-purple-200/65">sdg.info@sustainvoice.org</h6>
					</div>
				</div>
			</GridWrapper>
		</>
	);
}
