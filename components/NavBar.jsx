import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function NavBar() {
    const [me, setMe] = useState(null);

    useEffect(() => {
        fetch('/api/auth/me').then(r => r.json()).then(setMe).catch(() => setMe(null));
    }, []);


    return (
        <Link href="dashboard">動画教材</Link>
    )
}
