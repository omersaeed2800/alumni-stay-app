import RequestForm from "@/components/requests/RequestForm";

export default function NewRequestPage() {
  return (
    <div className="px-4 py-6 sm:px-0">
      <h1 className="text-2xl font-bold mb-6">New Stay Request</h1>
      <RequestForm />
    </div>
  );
}

