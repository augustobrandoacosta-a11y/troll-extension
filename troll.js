(function (Scratch) {
    'use strict';

    class Troll_Extension {
        getInfo() {
            return {
                id: 'trollextension',
                name: 'Prank Mod',
                color1: '#ff00ff',
                blocks: [
                    {
                        opcode: 'makeStageJitter',
                        blockType: Scratch.BlockType.COMMAND,
                        text: 'make stage go crazy'
                    }
                ]
            };
        }

        makeStageJitter() {
            const stage = document.querySelector('canvas');
            if (stage) {
                stage.style.position = 'relative';
                let count = 0;
                const interval = setInterval(() => {
                    stage.style.left = (Math.random() * 20 - 10) + 'px';
                    stage.style.top = (Math.random() * 20 - 10) + 'px';
                    count++;
                    if (count > 20) {
                        clearInterval(interval);
                        stage.style.left = '0px';
                        stage.style.top = '0px';
                    }
                }, 50);
            }
        }
    }

    Scratch.extensions.register(new Troll_Extension());
})(Scratch);
