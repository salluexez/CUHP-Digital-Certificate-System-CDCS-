import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginAdmin } from "../../api/authApi";
import { useAuth } from "../../app/providers";
import { PageShell } from "../../components/layout/PageShell";
import { PrimaryButton } from "../../components/ui/Buttons";
import { TextInput } from "../../components/ui/Inputs";
import { toast } from "sonner";

const schema = z.object({
  email: z.string().email("Enter a valid email."),
  password: z.string().min(1, "Password is required."),
});

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      email: "admin@cuhp.ac.in",
      password: "ChangeMe123!",
    },
  });

  async function onSubmit(values) {
    try {
      setIsSubmitting(true);
      const response = await loginAdmin(values);
      login(response.token, response.admin);
      toast.success("Welcome back.");
      navigate("/admin/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <PageShell
      eyebrow="Admin Login"
      title="Access the certificate office."
      description="This workspace is restricted to university administrators responsible for event records and certificate issuance."
    >
      <div className="editorial-card max-w-xl p-8 md:p-10">
        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <TextInput label="Admin Email" error={errors.email?.message} {...register("email")} />
          <TextInput
            label="Password"
            type="password"
            error={errors.password?.message}
            {...register("password")}
          />
          <PrimaryButton className="w-full" disabled={isSubmitting} type="submit">
            {isSubmitting ? "Signing in..." : "Sign In"}
          </PrimaryButton>
        </form>
      </div>
    </PageShell>
  );
}
