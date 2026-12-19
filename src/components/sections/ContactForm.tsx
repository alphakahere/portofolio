"use client";
import type { FormEvent } from "react";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";

type Props = {
	email: string;
	/** `subject` contains a literal `{name}`, filled in on submit. */
	labels: { name: string; message: string; submit: string; hint: string; subject: string };
};

/** There is no backend: submitting opens the visitor's email app with the message filled in. */
export default function ContactForm({ email, labels }: Props) {
	const onSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		const name = String(data.get("name"));
		const subject = encodeURIComponent(labels.subject.split("{name}").join(name));
		const body = encodeURIComponent(String(data.get("message")));
		window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
	};

	return (
		<form
			onSubmit={onSubmit}
			className="mx-auto mt-14 grid max-w-[480px] gap-5 rounded-md border border-border bg-background p-5 md:p-8"
		>
			<FormField name="name" label={labels.name} autoComplete="name" />
			<FormField name="message" label={labels.message} multiline />
			<div>
				<Button type="submit" variant="secondary" className="w-full" aria-describedby="form-hint">
					{labels.submit}
				</Button>
				<p id="form-hint" className="mt-3 text-center text-sm text-foreground-muted">
					{labels.hint}
				</p>
			</div>
		</form>
	);
}
