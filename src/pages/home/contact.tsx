import { useState, type FormEvent } from "react";

interface ContactProps {
	classNames?: string;
}

export default function Contact({ classNames }: ContactProps) {
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [email, setEmail] = useState("");
	const [description, setDescription] = useState("");
	const [phoneNo, setPhoneNo] = useState("");

	const handleSubmit = (event: FormEvent) => {
		event.preventDefault();

		console.log({ firstName, lastName, email, phoneNo, description });
	};

	return (
		<section className={`flex flex-col justify-start items-center ${classNames}`} id="contact">
			<form className="w-full flex justify-center min-h-[40rem]" onSubmit={handleSubmit}>
				<div className="max-w-screen-xl m-0 sm:m-10 sm:rounded-lg flex justify-around flex-1">
					<div className="w-full lg:w-1/2 xl:w-5/12">
						<div className="flex flex-col items-center w-full">
							<h1 className="italic text-blue-900 font-extralight text-4xl -tracking-wider mt-8 md:mt-0">Send a request</h1>
							<div className="flex flex-col md:flex-row md:w-full md:justify-between md:gap-5 w-full mt-5 md:mt-10">
								<input
									className="w-full px-2 py-1 font-medium border-b border-blue-800 text-sm outline-none placeholder:italic h-12"
									type="text"
									placeholder="First name"
									value={firstName}
									onChange={(e) => setFirstName(e.target.value)}
								/>
								<input
									className="w-full px-2 py-1 font-medium border-b border-blue-800 text-sm outline-none placeholder:italic h-12 mt-4 md:mt-0"
									type="text"
									placeholder="Last name"
									value={lastName}
									onChange={(e) => setLastName(e.target.value)}
								/>
							</div>
							<input
								className="w-full px-2 py-1 font-medium border-b border-blue-800 text-sm outline-none placeholder:italic h-12 mt-4"
								type="email"
								placeholder="Email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
							/>
							<input
								className="w-full px-2 py-1 font-medium border-b border-blue-800 text-sm outline-none placeholder:italic h-12 mt-4"
								type="number"
								placeholder="Phone no"
								value={phoneNo}
								onChange={(e) => setPhoneNo(e.target.value)}
							/>
							<textarea
								className="w-full h-44 mt-5 border-b px-2 py-1 font-medium border-blue-800 text-sm outline-none placeholder:italic"
								placeholder="Problem brief"
								value={description}
								onChange={(e) => setDescription(e.target.value)}
							></textarea>
							<button
								className="self-end rounded-4xl px-12 py-2 text-blue-900 bg-blue-50 mt-6 duration-300 cursor-pointer hover:shadow"
								type="submit"
							>
								Send
							</button>
							<p className="mt-6 text-xs text-gray-600 text-center">
								I agree to csi's
								<a href="#" className="border-b border-gray-500 border-dotted">
									{" "}
									Terms of Service{" "}
								</a>
								and its
								<a href="#" className="border-b border-gray-500 border-dotted">
									{" "}
									Privacy Policy{" "}
								</a>
							</p>
						</div>
					</div>
					<div className="flex-1 text-center hidden lg:flex max-w-md">
						<img
							src="https://images.unsplash.com/photo-1736664031253-d3581dbd9d07?q=50&w=3087&auto=format"
							className="object-cover bg-center bg-no-repeat rounded-t-4xl opacity-75 h-full"
						></img>
					</div>
				</div>
			</form>
		</section>
	);
}
