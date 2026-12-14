const ComparisonsId = async ({
    params,
}: {
    params: Promise<{ id: string }>;
}) => {
    const { id } = await params;
    return <h1>Comparisons id: {id}</h1>;
};

export default ComparisonsId;
