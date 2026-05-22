import Plugin from '@ckeditor/ckeditor5-core/src/plugin';
import ButtonView from '@ckeditor/ckeditor5-ui/src/button/buttonview';

export default class FileBankPlugin extends Plugin {
    init() {
        const editor = this.editor;

        // Safely retrieve the custom function from the config
        const pluginConfig = editor.config.get('toolbar.fileBankPluginConfig')
        const fileBankButtonAction = pluginConfig ? pluginConfig.fileBankButtonAction : null;

        editor.ui.componentFactory.add('fileBank', locale => {
            const view = new ButtonView(locale);

            view.set({
                label: 'File Bank',
                icon: '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path fill="#2dcc9f" d="M6 2h14l6 6v20H6z"/><path fill="#fff" d="M20 2v6h6M10 14h12M10 20h12M10 26h8" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
                tooltip: true
            });

            // Execute the custom function when the button is clicked
            view.on('execute', () => {
                if (typeof fileBankButtonAction === 'function') {
                    fileBankButtonAction(locale);
                } else {
                    console.warn('No custom function provided for the File Bank button.');
                }
            });

            return view;
        });
    }

}
