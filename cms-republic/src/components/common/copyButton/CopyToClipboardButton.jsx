import { useState } from "react";
import { IconButton, Snackbar, Tooltip } from "@mui/material";
import { Icon } from "@iconify/react";

const CopyToClipboardButton = (props) => {
    const { textToCopy, toolTiptitle = 'Click to Copy', iconSize = 'medium' } = props;
    const [open, setOpen] = useState(false);

    const handleClick = () => {
        setOpen(true);
        navigator.clipboard.writeText(textToCopy);
    };

    return (
        <>
            {
                textToCopy?.length > 0 && <Tooltip title={toolTiptitle}>
                    <IconButton sx={{ width: '100%' }} size={iconSize} onClick={handleClick} color="primary">
                        <Icon icon='mynaui:copy' />
                    </IconButton>
                    <Snackbar
                        message="Copied to clibboard"
                        anchorOrigin={{ vertical: "top", horizontal: "right" }}
                        autoHideDuration={2000}
                        onClose={() => setOpen(false)}
                        open={open}
                    />
                </Tooltip>
            }
        </>
    );
};

export default CopyToClipboardButton;
