'use client';

import { useQuery } from '@tanstack/react-query';
import { orpc } from '@/integrations/orpc/client';

const HomeMain = () => {
    const { data: users } = useQuery(orpc.users.index.queryOptions());

    return (
        <div className='max-h-150 overflow-auto rounded-xl border bg-smoke-sm'>
            <pre className='p-4'>{JSON.stringify(users, null, 2)}</pre>
        </div>
    );
};

export { HomeMain };
