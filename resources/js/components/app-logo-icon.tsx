import { HTMLAttributes } from 'react';
import { Link } from '@inertiajs/react';

export default function AppLogoIcon({ className, ...props }: HTMLAttributes<HTMLImageElement>) {
    return (
        <Link href={route('home')}> 
            <img
                {...props}
                src="/storage/Logo.png" 
                alt="Bakery Logo" 
                className={`${className} rounded-md object-cover hover:opacity-80 transition-opacity cursor-pointer`} 
            />
        </Link>
    );
}