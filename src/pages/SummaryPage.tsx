import {Link} from "react-router";

interface SummaryPageProps {
    total: number;
    active: number;
}

export default function SummaryPage({total, active}: SummaryPageProps) {
    return (
        <main className="page">
            <h1>Device summary</h1>
            <p className="summary">Number of devices: {total}</p>
            <p className="summary">Active devices: {active}</p>
            <p className="summary">Inactive devices: {total - active}</p>
            <Link className="link" to="/">Back to devices</Link>
        </main>
    );
}
