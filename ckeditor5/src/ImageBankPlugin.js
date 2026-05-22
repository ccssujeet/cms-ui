// components/ImageBankPlugin.js

import Plugin from '@ckeditor/ckeditor5-core/src/plugin';
import ButtonView from '@ckeditor/ckeditor5-ui/src/button/buttonview';

export default class ImageBankPlugin extends Plugin {
    init() {
        const editor = this.editor;

        // Safely retrieve the custom function from the config
        const pluginConfig = editor.config.get('toolbar.imageBankPluginConfig')
        const imageBankButtonAction = pluginConfig ? pluginConfig.imageBankButtonAction : null;

        editor.ui.componentFactory.add('imageBank', locale => {
            const view = new ButtonView(locale);

            view.set({
                label: 'Image Bank',
                icon: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path fill="#2dcc9f" d="M30 5.851v20.298H2V5.851z"/><path fill="#fff" d="M24.232 8.541a2.2 2.2 0 1 0 1.127.623a2.2 2.2 0 0 0-1.127-.623M18.111 20.1q-2.724-3.788-5.45-7.575L4.579 23.766h10.9q1.316-1.832 2.634-3.663M22.057 16q-2.793 3.882-5.584 7.765h11.169Q24.851 19.882 22.057 16"/></svg>',
                tooltip: true
            });

            // Execute the custom function when the button is clicked
            view.on('execute', () => {
                if (typeof imageBankButtonAction === 'function') {
                    imageBankButtonAction(locale);
                } else {
                    console.warn('No custom function provided for the Image Bank button.');
                }
            });

            return view;
        });
    }

}
