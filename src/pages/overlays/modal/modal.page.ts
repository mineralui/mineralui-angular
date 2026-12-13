import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MModal, MModalFooter} from '@banzamel/mineralui-angular/overlays/modal'
import type {MModalSize} from '@banzamel/mineralui-angular/overlays/modal'
import {MCode} from '@banzamel/mineralui-angular/typography/code'
import {MList, MListItem} from '@banzamel/mineralui-angular/typography/list'
import {MText} from '@banzamel/mineralui-angular/typography/text'
import modalFluid from '@generated/examples/overlays/modal/modal-fluid'
import modalForm from '@generated/examples/overlays/modal/modal-form'
import modalPhone from '@generated/examples/overlays/modal/modal-phone'
import {DocArticle, DocSection} from '@kit/doc-article/doc-article'
import {DocPlayground} from '@kit/doc-playground/doc-playground'
import {booleanControl, selectControl} from '@kit/doc-playground/playground-controls'
import {DocPreview} from '@kit/doc-preview/doc-preview'
import {DocPropsTable} from '@kit/doc-props-table/doc-props-table'
import {MODAL_TOKENS} from '@kit/doc-tokens-table/component-tokens'
import {DocTokensTable} from '@kit/doc-tokens-table/doc-tokens-table'

const SIZES: readonly MModalSize[] = ['sm', 'md', 'lg', 'xl']

@Component({
    selector: 'doc-modal-page',
    imports: [
        DocArticle,
        DocSection,
        DocPlayground,
        DocPreview,
        DocPropsTable,
        DocTokensTable,
        MButton,
        MCode,
        MList,
        MListItem,
        MModal,
        MModalFooter,
        MStack,
        MText,
    ],
    template: `
        <doc-article
            title="MModal"
            description="Blocking overlay for dense details, confirmations and mobile-friendly drilldown flows."
        >
            <doc-section title="Playground" description="Toggle inputs and open the modal to test combinations.">
                <doc-playground [controls]="controls" [code]="code()">
                    <button mButton size="sm" (click)="open.set(true)">Open modal</button>
                    <m-modal
                        [(open)]="open"
                        [heading]="withHeading() ? 'Release checklist' : undefined"
                        [description]="
                            withDescription() ? 'Confirm the visual pass before publishing the package.' : undefined
                        "
                        ariaLabel="Release checklist"
                        [size]="size()"
                        [fluid]="fluid()"
                        [closeOnBackdrop]="closeOnBackdrop()"
                        [closeOnEscape]="closeOnEscape()"
                    >
                        <m-stack>
                            <p mText>Verify docs coverage for new exports.</p>
                            <p mText>Run the framework build and smoke-check the website preview.</p>
                            <p mText>Publish only after the documented release is verified.</p>
                        </m-stack>
                        @if (withFooter()) {
                            <button mButton mModalFooter (click)="open.set(false)">Close</button>
                        }
                    </m-modal>
                </doc-playground>
            </doc-section>

            <doc-section
                title="Form, lazy content and focus"
                description="Content in <ng-template mModalContent> exists only while the modal is open. Focus starts on the field marked autoFocus (or autofocus); Escape in the open Visibility list closes only the list; Save shows a toast above the open modal."
            >
                <doc-preview [example]="examples.modalForm" />
            </doc-section>

            <doc-section
                title="On a phone"
                description="fullscreenBelow='md' fills the viewport at 768 px and below: no margins, the header and footer stay in place and the body scrolls (pure CSS, right on a prerendered page). mModalFooter='actions' aligns the actions to the end; at 640 px and below they take the full width and stack with the last one — the primary action — on top. Without these inputs the modal looks as in MineralUI for React."
            >
                <doc-preview [example]="examples.modalPhone" />
            </doc-section>

            <doc-section
                title="Wide screens"
                description="fluid lets the md, lg and xl presets grow with the viewport above 1280 px — lg up to 1200 px, xl up to 1440 px, md up to 720 px — so two-column details are not squeezed on a large monitor. At 1280 px and below, and without fluid, the presets keep their widths. Open both modals on a wide screen to compare."
            >
                <doc-preview [example]="examples.modalFluid" />
            </doc-section>

            <doc-section
                title="CSS tokens"
                description="Angular only — unset, the modal looks as before. The preset widths, the frame and the fluid caps are custom properties: set them on :root or on any ancestor of the modal (they inherit into the top layer)."
            >
                <doc-tokens-table [tokens]="tokens" />
            </doc-section>

            <doc-section title="Behaviour">
                <ul mList>
                    <li mListItem>
                        The modal is a native <code mCode>&lt;dialog&gt;</code> opened with
                        <code mCode>showModal()</code>: it sits in the browser's top layer, the rest of the page is
                        inert (Tab cannot leave the modal) and the page does not scroll.
                    </li>
                    <li mListItem>
                        Focus moves to the element with <code mCode>autofocus</code>, otherwise to the panel, and
                        returns to the element that had it (usually the trigger) after closing.
                    </li>
                    <li mListItem>
                        <strong>Escape</strong> closes the topmost layer only — a popover inside the modal closes first.
                    </li>
                    <li mListItem>
                        <code mCode>(closed)</code> reports why the modal closed itself: <code mCode>escape</code> or
                        <code mCode>backdrop</code>. Setting <code mCode>open</code> to
                        <code mCode>false</code> yourself emits nothing.
                    </li>
                </ul>
            </doc-section>

            <doc-section title="Differences from MineralUI for React">
                <ul mList>
                    <li mListItem>
                        <code mCode>open</code> + <code mCode>onClose</code> → <code mCode>[(open)]</code> and
                        <code mCode>(closed)</code>; <code mCode>title</code> → <code mCode>heading</code>;
                        <code mCode>footer</code> → an element with <code mCode>mModalFooter</code>.
                    </li>
                    <li mListItem>
                        The description is announced as the dialog's description (<code mCode>aria-describedby</code>;
                        React leaves it unlinked).
                    </li>
                    <li mListItem>
                        The modal renders where you place it, not in a portal: the top layer puts it above everything,
                        and a local <code mCode>[mTheme]</code> around it applies.
                    </li>
                    <li mListItem>
                        The body and footer have the same horizontal padding as the header (React: a smaller one).
                    </li>
                    <li mListItem>
                        Angular only: <code mCode>fullscreenBelow</code>, <code mCode>fluid</code>, the width tokens and
                        the <code mCode>actions</code> footer layout (<code mCode>mModalFooter="actions"</code>).
                    </li>
                </ul>
            </doc-section>

            <doc-section title="API">
                <doc-props-table api="MModal" />
                <doc-props-table api="MModalFooter" />
            </doc-section>
        </doc-article>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalPage {
    protected readonly examples = {modalFluid, modalForm, modalPhone}
    protected readonly tokens = MODAL_TOKENS

    protected readonly open = signal(false)
    protected readonly size = signal<MModalSize>('md')
    protected readonly withHeading = signal(true)
    protected readonly withDescription = signal(true)
    protected readonly withFooter = signal(true)
    protected readonly fluid = signal(false)
    protected readonly closeOnBackdrop = signal(true)
    protected readonly closeOnEscape = signal(true)
    protected readonly controls = [
        selectControl('size', this.size, SIZES),
        booleanControl('heading', this.withHeading),
        booleanControl('description', this.withDescription),
        booleanControl('footer', this.withFooter),
        booleanControl('fluid', this.fluid),
        booleanControl('closeOnBackdrop', this.closeOnBackdrop),
        booleanControl('closeOnEscape', this.closeOnEscape),
    ]

    protected readonly code = computed(() => {
        const attrs = [
            '[(open)]="open"',
            this.withHeading() ? 'heading="Release checklist"' : 'ariaLabel="Release checklist"',
            this.withDescription() && 'description="Confirm the visual pass before publishing."',
            this.size() !== 'md' && `size="${this.size()}"`,
            this.fluid() && 'fluid',
            !this.closeOnBackdrop() && '[closeOnBackdrop]="false"',
            !this.closeOnEscape() && '[closeOnEscape]="false"',
        ].filter((attr) => attr !== false)
        const footer = this.withFooter()
            ? '\n    <button mButton mModalFooter (click)="open.set(false)">Close</button>'
            : ''
        return `<button mButton (click)="open.set(true)">Open modal</button>

<m-modal
    ${attrs.join('\n    ')}
>
    <p mText>Modal content here.</p>${footer}
</m-modal>`
    })
}
