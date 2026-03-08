import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';

import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
};

export default function Login({
    status,
    canResetPassword,

}: Props) {
   return (
    <>
        <Head title="Log in" />

        <div className="min-h-screen w-full flex bg-white">

            {/* LEFT IMAGE */}
            <div className="hidden md:block md:w-1/2 h-screen">
                <img
                    src="/assets/loginpic.png"
                    alt="Login"
                    className="w-full h-full object-cover"
                />
            </div>

            {/* RIGHT FORM */}
            <div className="w-full md:w-1/2 flex items-center justify-center px-8">
                <div className="w-full max-w-md">

                    <h2 className="text-2xl font-bold mb-8 text-center">
                       Se connecter
                    </h2>

                    <Form
                        {...store.form()}
                        resetOnSuccess={['password']}
                        className="space-y-5"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div>
                                    <Label htmlFor="email">Email </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        required
                                        className="mt-1"
                                    />
                                    <InputError message={errors.email} />
                                </div>

                                <div>
                                    <div className="flex justify-between items-center">
                                        <Label htmlFor="password">Mot de passe</Label>
                                        {canResetPassword && (
                                            <TextLink href={request()} className="text-sm">
                                                Mot de passe oublié?
                                            </TextLink>
                                        )}
                                    </div>

                                    <Input
                                        id="password"
                                        type="password"
                                        name="password"
                                        required
                                        className="mt-1"
                                    />
                                    <InputError message={errors.password} />
                                </div>

                                <div className="flex items-center space-x-2">
                                    <Checkbox id="remember" name="remember" />
                                    <Label htmlFor="remember">Remember me</Label>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full mt-4"
                                    disabled={processing}
                                >
                                    {processing && <Spinner />}
                                    Se connecter
                                </Button>


                            </>
                        )}
                    </Form>
                </div>
            </div>
        </div>
    </>
);
}
