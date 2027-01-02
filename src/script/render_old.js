
// Delta time
let lastTime = 0;
let physicsFrame = 0;
let physicsFramerate = 1/15;
let firstTime = true;

function loop(timestamp) {
    // Convert milliseconds to seconds
    const dt = (timestamp - lastTime) / 1000;
    lastTime = timestamp;

    if(firstTime == null) firstTime = timestamp;


    physics(dt);
    update(dt);
    render();

    requestAnimationFrame(loop);
}


function physics(dt) {
    physicsFrame += dt;
    if(physicsFrame > physicsFramerate){
        for(let pipe of pipes){
            pipe.calculateFluid();
        }
        physicsFrame = 0;
    }
    
}

// Update game state
function update(dt) {
    for(let player of players.list){
        if(!player.connected) continue;
	   let controller = navigator.getGamepads()[player.controller];
	   if(controller == null) continue;


       player.spin_cooldown = Math.max(0, player.spin_cooldown-dt);

       if(controller.buttons[6].pressed && controller.buttons[7].pressed){
            // grab things
       } else if(controller.buttons[6].value > 0.2 && player.spin_cooldown === 0){
            // left trigger
            spinPipe(player.x,player.y,-1);
            player.spin_cooldown = 0.2;
       } else if(controller.buttons[7].value > 0.2 && player.spin_cooldown === 0){
            // right trigger
            spinPipe(player.x,player.y,1);
            player.spin_cooldown = 0.2;
       }



	   if(Math.abs(controller.axes[0]) + Math.abs(controller.axes[1]) < 0.1) continue;
        player.x += player.speed * dt * controller.axes[0] * controller.axes[0] * controller.axes[0] ;        
	   player.y += player.speed * dt * controller.axes[1] * controller.axes[1] * controller.axes[1] ;

        if (player.x > width) {
            player.x = -player.width;
        }


    }

    for(let t of transients){
        t.update();
    }
    mouse_highlight = null;
    for(let pipe of pipes){
        if(mouse_highlight == null && (pipe.column+1.5)*gridscale > mouse_position.x && (pipe.row+1.5)*gridscale > mouse_position.y){
            mouse_highlight = pipe.id;
        }
        pipe.updateFluid(dt);
    }
}

function drawglow(x, y, radius, r, g, b, v) {
  // 1. Define the radial gradient (inner circle -> outer circle)
  const gradient = bgctx.createRadialGradient(x, y, 0, x, y, radius);
  
  // 2. Add color stops using the same RGB values so it doesn't fade through gray/black
  gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${v*0.25})`);   // Solid center
  gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${v*0.05})`); // Mid fade
  gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);   // Fully transparent edge

  // 3. Draw the circle filled with the gradient
  bgctx.beginPath();
  bgctx.arc(x, y, radius, 0, Math.PI * 2);
  bgctx.fillStyle = gradient;
  bgctx.fill();
}

// Render frame
function render() {
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    bgctx.fillStyle = '#012';
    bgctx.fillRect(0, 0, width, height);

    for(let pipe of pipes){
        if(!pipe.sprite.ready) continue;
        ctx.save();
        ctx.translate((pipe.column+1)*gridscale, (pipe.row+1)*gridscale);
        ctx.rotate((pipe.orientation * 90 * Math.PI) / 180);
        //ctx.filter = 'hue-rotate(120deg)'; // accepts deg, rad, grad, or turn
        
        ctx.drawImage(
            pipe.sprite.frame_at(pipe.animation_offset, false), 
            //pipe.sprite.frames[0],
            Math.round(gridscale*-0.5),
            Math.round(gridscale*-0.5),
            gridscale,
            gridscale);

        if(mouse_highlight == pipe.id && pipe.type.highlights[0].ready){
            ctx.drawImage(
            pipe.type.highlights[0].frame_at(pipe.animation_offset, false), 
            //pipe.sprite.frames[0],
            Math.round(gridscale*-0.5),
            Math.round(gridscale*-0.5),
            gridscale,
            gridscale);
        }
        ctx.restore();
        /*ctx.drawImage(
            //pipe.sprite.frame_at(pipe.animation_offset, false), 
            pipe.sprite.frames[0],
            Math.round(pipe.center[0]+gridscale*0.5),
            Math.round(pipe.center[1]+gridscale*0.5),
            gridscale,
            gridscale);*/
        drawglow(pipe.center[0]+gridscale*0.5,pipe.center[1]+gridscale*0.5,150,color_values[pipe.color][0],color_values[pipe.color][1],color_values[pipe.color][2], pipe.color == 0 ? 0.5 : pipe.fluid[pipe.color-1]/1000)
        
        
    }

    // Draw player
	for(let player of players.list){
        if(!player.connected) continue;
        ctx.fillStyle = player_colors[player.number];
        ctx.fillRect(
            player.x,
            player.y,
            player.width,
            player.height
        );
    }
}