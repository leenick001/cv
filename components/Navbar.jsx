const navLinks = [
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" }, 
];

export const Navbar = () => {
    return (
    <header className="fixed top-0 left-0 right-0 bg-transparent py-5">
        <nav className="container mx-auto px-6 flex items-center justify-between">
            <a href="#" className="text-xl font-bold tracking-tight hover:text-primary">
                PM<span className="text-primary">.</span>
            </a>
            <div className="flex items-center gap-1">
                <div className="glass">
                {navLinks.map((link, index) => {
                    <a href={link.href} ley={index} className="px-4 py-2 text-sm text-muted-">
                        {link.label}
                    </a>
                })}
            </div>
            </div>
        <ul>
        <li className="text-yellow-600">f9879879idfjd</li>
        <li>kjs65465321321?££"$%£$jkh54</li>
    </ul>
    </nav>
    </header>
    )
};
