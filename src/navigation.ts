export interface NavItem {
    title: string;
    icon: string;
    to: string;
}

export const navItems: NavItem[] = [
    { title: 'Toegewezen Rapportages',  icon: 'mdi-book-outline',   to: '/assigned' },
    { title: 'Afgeronde Rapportages',   icon: 'mdi-book-check',     to: '/completed' },
    { title: 'Kennisbank',              icon: 'mdi-bookshelf',      to: '/knowledge' },
    { title: 'Instellingen',            icon: 'mdi-cog',            to: '/settings' },
]