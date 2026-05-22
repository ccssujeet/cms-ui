// components/PasteAsPlainTextPlugin.js

import Plugin from '@ckeditor/ckeditor5-core/src/plugin';
import ButtonView from '@ckeditor/ckeditor5-ui/src/button/buttonview';

export default class PasteAsPlainTextPlugin extends Plugin {
    init() {
        const editor = this.editor;

        // Safely retrieve the custom function from the config
        const pluginConfig = editor.config.get('toolbar.pasteAsPlainTextPluginConfig')
        const pasteAsPlainTextButtonAction = pluginConfig ? pluginConfig.pasteAsPlainTextButtonAction : null;

        editor.ui.componentFactory.add('paste', locale => {
            const view = new ButtonView(locale);

            view.set({
                label: 'Paste As plain Text',
                icon: '<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="2048" viewBox="0 0 2048 2048"><path fill="currentColor" d="M256 1792h768v128H128V256h512q0-53 20-99t55-82t81-55T896 0q53 0 99 20t82 55t55 81t20 100h512v640h-128V384h-128v256H384V384H256zM512 384v128h768V384h-256V256q0-27-10-50t-27-40t-41-28t-50-10q-27 0-50 10t-40 27t-28 41t-10 50v128zm1497 1664h-135l-85-256h-378l-85 256h-135l342-1024h134zm-263-384l-146-437l-146 437z"/></svg>',
                tooltip: true
            });

            // Execute the custom function when the button is clicked
            view.on('execute', () => {
                if (typeof pasteAsPlainTextButtonAction === 'function') {
                    pasteAsPlainTextButtonAction(locale);
                } else {
                    console.warn('No custom function provided for the Paste Button.');
                }
            });

            return view;
        });
    }

}
