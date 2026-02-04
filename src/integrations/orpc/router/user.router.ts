import { ORPCError, os } from '@orpc/server';

type User = {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zipcode: string;
        geo: {
            lat: string;
            lng: string;
        };
    };
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
};

const getUsers = os.route({ method: 'GET', path: '/api/rpc/users/index' }).handler(async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users', { method: 'GET' });

        if (!response.ok) {
            throw new ORPCError('INTERNAL_SERVER_ERROR', {
                message: 'Something wrong!',
            });
        }

        return (await response.json()) as User[];
    } catch (e) {
        const error = e as Error;
        throw new ORPCError('INTERNAL_SERVER_ERROR', {
            message: error.message,
        });
    }
});

export const userRouter = {
    index: getUsers,
};
