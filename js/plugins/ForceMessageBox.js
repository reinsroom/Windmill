(() => {
    const _placement = Window_Message.prototype.updatePlacement;
    Window_Message.prototype.updatePlacement = function() {
        _placement.call(this);

        this.x = 62;
        this.y = 602;
        this.width = 717;
        this.height = 117;
    };
})();