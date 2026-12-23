import React, { useEffect } from 'react';
import ContentContainer from '@/components/elements/ContentContainer';
import { CSSTransition } from 'react-transition-group';
import { useStoreState } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import tw from 'twin.macro';
import FlashMessageRender from '@/components/FlashMessageRender';
import { onDirt } from '@/assets/css/blocks';

export interface PageContentBlockProps {
    title?: string;
    className?: string;
    showFlashKey?: string;
}

const PageContentBlock: React.FC<PageContentBlockProps> = ({ title, showFlashKey, className, children }) => {
    const name = useStoreState((state: ApplicationStore) => state.settings.data!.name);

    useEffect(() => {
        if (title) {
            document.title = `${title} | ${name}`;
        }
    }, [title, name]);

    return (
        <CSSTransition timeout={150} classNames={'fade'} appear in>
            <>
                <ContentContainer css={tw`mt-6 mb-8 sm:mb-10`} className={className}>
                    {showFlashKey && <FlashMessageRender byKey={showFlashKey} css={tw`mb-4`} />}
                    {children}
                </ContentContainer>
                <ContentContainer css={tw`mb-4`}>
                    <p css={[tw`text-center text-xs font-medium`, onDirt, { color: '#d0d0d0' }]}>
                        {name} &middot; powered by{' '}
                        <a
                            rel={'noopener nofollow noreferrer'}
                            href={'https://pterodactyl.io'}
                            target={'_blank'}
                            css={[tw`underline hover:text-white`, { color: 'inherit' }]}
                        >
                            Pterodactyl&reg;
                        </a>
                    </p>
                </ContentContainer>
            </>
        </CSSTransition>
    );
};

export default PageContentBlock;
