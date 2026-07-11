import type { HTMLAttributes } from 'react';

// Dark mode has been removed — this component is kept as a stub for compatibility.
export default function AppearanceToggleTab({
    className = '',
    ...props
}: HTMLAttributes<HTMLDivElement>) {
    return <div className={className} {...props} />;
}
