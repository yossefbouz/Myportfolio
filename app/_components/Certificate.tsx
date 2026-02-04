import { cn } from '@/lib/utils';
import { ICertificate } from '@/types';
import Image from 'next/image';

interface Props {
    index: number;
    certificate: ICertificate;
    selectedCertificate: string | null;
    onMouseEnter: (_slug: string) => void;
}

const Certificate = ({
    index,
    certificate,
    selectedCertificate,
    onMouseEnter,
}: Props) => {
    return (
        <div
            className="project-item group leading-none py-5 md:border-b first:!pt-0 last:pb-0 last:border-none md:group-hover/certificates:opacity-30 md:hover:!opacity-100 transition-all"
            onMouseEnter={() => onMouseEnter(certificate.slug)}
        >
            {selectedCertificate === null && certificate.thumbnail && (
                <Image
                    src={certificate.thumbnail}
                    alt={certificate.title}
                    width="300"
                    height="200"
                    className={cn(
                        'w-full object-cover mb-6 aspect-[3/2] object-top',
                    )}
                    loading="lazy"
                />
            )}
            <div className="flex gap-2 md:gap-5">
                <div className="font-anton text-muted-foreground">
                    _{(index + 1).toString().padStart(2, '0')}.
                </div>
                <div>
                    <h4 className="text-3xl xs:text-5xl flex gap-4 font-anton transition-all duration-700 bg-gradient-to-r from-primary to-foreground from-[50%] to-[50%] bg-[length:200%] bg-right bg-clip-text text-transparent group-hover:bg-left">
                        {certificate.title}
                    </h4>
                    {certificate.issuer && (
                        <div className="mt-2 text-muted-foreground text-xs">
                            {certificate.issuer}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Certificate;
