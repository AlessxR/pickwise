const TitlePage = ({
    title,
    subtitle,
}: {
    title: string;
    subtitle: string;
}) => {
    return (
        <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-semibold">{title}</h1>
            <p className="text-caption text-muted">{subtitle}</p>
        </div>
    );
};

export default TitlePage;
