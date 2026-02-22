import { MdElevatedButton } from '@material/web/button/elevated-button';
import { MdFilledButton } from '@material/web/button/filled-button';

declare global {
    interface HTMLElementTagNameMap {
        'md-elevated-button': MdElevatedButton;
        'md-filled-button': MdFilledButton;
    }
}
