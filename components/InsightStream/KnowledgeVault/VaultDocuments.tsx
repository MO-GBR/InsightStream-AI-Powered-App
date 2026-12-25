import { convertDate } from '@/lib/utils/Date';
import { DocumentType } from '@/types';

const docs = [
    {
        id: 1,
        fileName: "brand_voice.pdf",
        type: "PDF",
        createdAt: "2 hours ago",
    },
    {
        id: 2,
        fileName: "support_playbook.pdf",
        type: "PDF",
        createdAt: "Yesterday",
    },
];

const VaultDocuments = async ({ documents }: { documents: DocumentType[] }) => {
    return (
        <div className='rounded-xl border p-6 overflow-scroll'>
            <h3 className='mb-4 font-semibold'>
                Stored Documents
            </h3>
            {
                documents.length === 0
                    ? (
                        <div className='w-full text-center text-2xl text-green-200 font-bold'>There is no documents yet.</div>
                    )
                    : (
                        <table className='text-sm w-full'>
                            <thead className='text-muted-foreground'>
                                <tr>
                                    <th className="text-left py-2">File</th>
                                    <th className="text-left max-lg:mr-3">Type</th>
                                    <th className="text-left">Uploaded</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    documents.map((doc) => (
                                        <tr key={doc.id} className='border-t'>
                                            <th className='py-2 text-left max-lg:mr-3'>{doc.fileName}</th>
                                            <th className='text-left max-lg:mr-3'>{doc.type}</th>
                                            <th className='text-left'>{convertDate(doc.createdAt)}</th>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    )
            }
        </div>
    )
}

export default VaultDocuments