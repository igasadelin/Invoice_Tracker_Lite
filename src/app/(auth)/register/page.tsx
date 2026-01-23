import { registerAction } from "./actions";

export default function RegisterPage() {
  return (
    <form action={registerAction} className="space-y-4">
      <input
        name="email"
        type="email"
        placeholder="Email"
        className="border p-2 w-full"
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        className="border p-2 w-full"
        required
      />

      <button type="submit" className="bg-black text-white px-4 py-2">
        Register
      </button>
    </form>
  );
}
