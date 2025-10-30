interface HeaderProps {
    text : string
}

export default function Header({text}: HeaderProps) {
    return (
        <div className="text-center py-4">
            <h1>{text}</h1>
        </div>
    )
};
