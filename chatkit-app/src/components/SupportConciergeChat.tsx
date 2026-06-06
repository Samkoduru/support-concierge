import { ChatKit, useChatKit } from "@openai/chatkit-react";

export function SupportConciergeChat() {
  const { control } = useChatKit({
    api: {
      async getClientSecret(existing) {
        if (existing) {
          // optional: handle session refresh here
        }

        const res = await fetch("/api/chatkit/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        });

        const { client_secret } = await res.json();
        return client_secret;
      },
    },
  });

  return (
    <div className="h-full w-full rounded-2xl overflow-hidden bg-white shadow-2xl border border-gray-100 flex flex-col">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-4 text-white">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          Support Concierge
        </h3>
        <p className="text-sm text-blue-100 opacity-90 mt-1">Real-time help powered by Agent Builder</p>
      </div>
      <div className="flex-1 overflow-hidden relative bg-gray-50/50">
        <ChatKit control={control} className="h-full w-full" />
      </div>
    </div>
  );
}
