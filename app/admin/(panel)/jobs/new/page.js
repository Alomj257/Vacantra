import JobForm from '@/components/admin/JobForm';
export default function Page({ searchParams }) { return <JobForm fromId={searchParams?.from} />; }
