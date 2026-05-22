import { Button, Card, CardActions, CardContent, CardHeader, Grid, IconButton, Stack, Typography } from "@mui/material"
import useMenuManager from "./useMenuManager"
import { GridContextProvider, GridDropZone, GridItem } from "react-grid-dnd"
import Icon from 'src/@core/components/icon'
import MenuManagerModal from "./modal"
import { getFullImageUrl } from "src/utils"
import { SAVE_MODE } from "src/utils/Constants"

const MenuManager = () => {

    const {
        levelOneMenus,

        menuManagerTranslation,

        dragAndDropHandler,

        updateMenuOrder,

        selectedMenu,
        setSelectedMenu,

        saveMode,
        setSaveMode,
        setRefreshMenuList
    } = useMenuManager()

    return (
        <>
            <Card>
                <CardHeader title={menuManagerTranslation?.title} />
                <CardContent>
                    <GridContextProvider onChange={dragAndDropHandler}>
                        <GridDropZone
                            id='selected'
                            boxesPerRow={5}
                            rowHeight={100}
                            style={{ height: 100 * Math.ceil(levelOneMenus?.length / 5) }}
                        >
                            {
                                levelOneMenus?.map((menu, index) => {
                                    return <GridItem key={menu?._id || index}>
                                        <Card style={{ margin: "10px" }}>
                                            <span
                                                style={{
                                                    display: "inline-block",
                                                    width: "10px",
                                                    height: "10px",
                                                    borderRadius: "50%",
                                                    backgroundColor: menu?.status ? "green" : "red",
                                                    marginLeft: "10px",
                                                }}
                                            ></span>
                                            <CardHeader
                                                style={{ padding: "0px 5px 20px" }}
                                                titleTypographyProps={{ style: { fontSize: "14px" } }}
                                                title={
                                                    <Stack flexDirection={"row"} justifyContent={"center"} gap={2}>
                                                        {(menu?.icon?.length > 0) && <img src={getFullImageUrl(menu?.icon)} style={{ width: '100%', maxWidth: "15%", aspectRatio: "16/9" }} />}
                                                        <Typography variant='button'>{menu?.frontend_name}
                                                        </Typography>
                                                        {(menu?.badge?.length > 0) && <img src={getFullImageUrl(menu?.badge)} style={{ width: '100%', maxWidth: "12%", aspectRatio: "16/9" }} />}
                                                    </Stack>
                                                }
                                                action={
                                                    <IconButton
                                                        size='small'
                                                        onClick={() => {
                                                            setSelectedMenu(menu)
                                                            setSaveMode(SAVE_MODE.UPDATE)
                                                        }}
                                                    >
                                                        <Icon icon='mdi:edit' />
                                                    </IconButton>
                                                }
                                            />
                                        </Card>
                                    </GridItem>
                                })
                            }
                        </GridDropZone>
                    </GridContextProvider>
                </CardContent>
                <CardActions>
                    <Grid container justifyContent={"center"} gap={5}>
                        {/* <Button variant="outlined" color="error">Reset</Button> */}
                        <Button
                            variant="contained"
                            color="success"
                            onClick={updateMenuOrder}
                        >
                            Update
                        </Button>

                        <Button
                            variant="contained"
                            color="info"
                            onClick={() => {
                                setSaveMode(SAVE_MODE.CREATE)
                            }}
                        >
                            Add Menu
                        </Button>
                    </Grid>

                </CardActions>
            </Card>

            <MenuManagerModal
                setRefreshMenuList={setRefreshMenuList}
                selectedMenu={selectedMenu}
                mode={saveMode}
                onClose={() => {
                    setSelectedMenu(undefined)
                    setSaveMode(undefined)
                }}
            />
        </>
    )
}

export default MenuManager