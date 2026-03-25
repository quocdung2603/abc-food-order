import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useAuthStore } from '@frontend/stores';
import { useNavigate } from 'react-router';

const signInSchema = z.object({
  username: z.string().min(3, 'Vui lòng nhập tên đăng nhập'),
  password: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
});

type signInFormValue = z.infer<typeof signInSchema>;

const SignInPage = () => {
  const { signIn } = useAuthStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<signInFormValue>({
    resolver: zodResolver(signInSchema),
  });

  const onSubmit = async (data: signInFormValue) => {
    const { username, password } = data;
    await signIn(username, password);
    navigate('/');
  };

  return (
    <div className="absolute inset-0 z-10 flex min-h-svh flex-col items-center justify-center bg-slate-100 p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-md mx-auto space-y-3 bg-white shadow-md p-4 rounded"
        >
          <div className='flex flex-col items-center'>
            <h1 className='text-xl font-semibold'>ABC FOOD ORDER</h1>
            <h2>Chào mừng trở lại! Hãy đăng nhập tài khoản của bạn</h2>
          </div>
          <div className="flex flex-col gap-3">
            <label htmlFor="username" className="block text-md">
              Tài khoản
            </label>
            <input id="username" className="p-2 border rounded" {...register('username')} />
            {errors.username && (
              <p className="text-sm text-red-500"> {errors.username.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="block text-md">
              Mật khẩu
            </label>
            <input
              id="password"
              type="password"
              className="p-2 border rounded"
              placeholder="Nhập mật khẩu..."
              {...register('password')}
            />
            {errors.password && (
              <p className="text-sm text-red-500"> {errors.password.message}</p>
            )}
          </div>
          <button
            type="submit"
            className="w-full p-2 border rounded bg-blue-500 text-white"
            disabled={isSubmitting}
          >
            Đăng nhập
          </button>
        </form>
      </div>
    </div>
  );
};

export default SignInPage;
