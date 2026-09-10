tests.register("Float all", 5, () => {
    const config = getDefaultConfig();
    const { qtMock, workspaceMock, world } = init(config);
    const clientManager = getClientManager(world);

    const [client1, client2] = workspaceMock.createClients(2);
    Assert.grid(config, tilingArea, 100, [[client1], [client2]], true);

    qtMock.fireShortcut("karousel-window-toggle-floating-all");
    Assert.notTiledClient(clientManager, client1);
    Assert.notTiledClient(clientManager, client2);

    // windows added while the mode is on are floating too
    const [client3] = workspaceMock.createClients(1);
    Assert.notTiledClient(clientManager, client3);

    qtMock.fireShortcut("karousel-window-toggle-floating-all");
    Assert.grid(config, tilingArea, 100, [[client1], [client2], [client3]], true);
});

tests.register("Float all on startup", 1, () => {
    const config = getDefaultConfig();
    config.floatAllOnStartup = true;
    const { qtMock, workspaceMock, world } = init(config);
    const clientManager = getClientManager(world);

    const [client1] = workspaceMock.createClients(1);
    Assert.notTiledClient(clientManager, client1);

    qtMock.fireShortcut("karousel-window-toggle-floating-all");
    Assert.tiledClient(clientManager, client1);
});
