import { defineStore } from 'pinia'

interface Room {
	id: string
	name: string
	description: string
	neighbors: { up?: string; down?: string; left?: string; right?: string }
}

const rooms: Record<string, Room> = {
	a: {
		id: 'a',
		name: 'Entrance',
		description: 'The main entrance of the building opens with tall glass doors that let in beams of sunlight. The polished floor reflects the light, making the space feel both grand and welcoming. A faint echo follows every footstep as people pass through.',
		neighbors: { up: 'b', left: 'e', down: 'g' }
	},
	b: {
		id: 'b',
		name: 'Admin Office',
		description: 'Stacks of paperwork and folders clutter every desk, while the faint smell of coffee lingers in the air. Phones ring sporadically, mixing with the soft tapping of keyboards. It is the nerve center of the campus, busy yet strangely ordered.',
		neighbors: { up: 'c', down: 'a' }
	},
	c: {
		id: 'c',
		name: 'IT Department',
		description: 'Rows of humming servers line the walls, their blinking lights casting a soft, constant glow. The temperature is cool, almost sterile, maintained to protect the delicate equipment. Low voices of technicians occasionally rise above the steady drone of machines.',
		neighbors: { left: 'd', down: 'b' }
	},
	d: {
		id: 'd',
		name: 'Professor Hall',
		description: 'A grand hall stretches wide, its walls covered with portraits of past professors, their painted eyes following every step. The air carries a faint musty scent, mingling with the hush of footsteps on old wood. Quiet conversations echo softly, as though the hall itself demands reverence.',
		neighbors: { right: 'c' }
	},
	e: {
		id: 'e',
		name: 'Auditorium',
		description: 'The vast auditorium is filled with rows of empty seats, their fabric worn from countless audiences. A stage dominates the front, its wooden boards still resonating with the echoes of past speeches and performances. The air feels heavy with history, every corner a memory of applause.',
		neighbors: { right: 'a', down: 'f' }
	},
	f: {
		id: 'f',
		name: 'Vending Machine Area',
		description: 'The steady hum of vending machines fills the space, accompanied by the faint buzz of fluorescent lights overhead. The smell of packaged snacks and sugary drinks lingers in the air. Crumpled wrappers and coins occasionally rattle in the corner bins, signs of passing students.',
		neighbors: { up: 'e', right: 'g' }
	},
	g: {
		id: 'g',
		name: 'Sports Complex',
		description: 'The wide courts are alive with the sound of bouncing balls, squeaking shoes, and distant whistles. Sweat and determination mix in the air, giving the complex an energy that is almost palpable. Echoes of cheers and practice drills spill across the vast open space.',
		neighbors: { up: 'a', left: 'f', right: 'h' }
	},
	h: {
		id: 'h',
		name: 'Biology Lab',
		description: 'Rows of microscopes line the benches, surrounded by glass jars containing preserved specimens. The harsh overhead lights cast sharp shadows across workstations littered with notes and instruments. The room smells faintly of chemicals and disinfectant, hinting at ongoing experiments.',
		neighbors: { left: 'g', right: 'i', down: 'l' }
	},
	i: {
		id: 'i',
		name: 'Chemistry Lab',
		description: 'The air is heavy with the tang of chemicals, a mix of sharp and sweet that clings to the walls. Glassware of every shape and size gleams under bright lights, neatly arranged yet ready for use. Occasional scorch marks on tables hint at both discovery and mishap.',
		neighbors: { left: 'h', up: 'j', right: 'q' }
	},
	j: {
		id: 'j',
		name: 'Physics Lab',
		description: 'Chalkboards filled with equations stretch across the walls, their white scribbles layered with years of theories. Odd contraptions of wires, weights, and lasers rest on benches, silent testaments to experiments in progress. The atmosphere buzzes with the curiosity of discovery, as though the air itself vibrates with ideas.',
		neighbors: { up: 'k', down: 'i' }
	},
	k: {
		id: 'k',
		name: 'Dark Room',
		description: 'The dim red glow casts long, unsettling shadows across trays filled with developing photographs. The faint smell of chemicals lingers in the still air, mixing with the silence of concentration. Every corner holds a secret image slowly coming to life on paper.',
		neighbors: { down: 'j' }
	},
	l: {
		id: 'l',
		name: 'Clinic',
		description: 'The sterile smell of antiseptic greets you immediately, mixed with the faint rustle of curtains drawn around beds. Cabinets line the walls, filled with bandages, medicines, and medical tools that glint under soft lighting. A calm quietness pervades the room, designed to soothe the unwell.',
		neighbors: { up: 'h', down: 'm' }
	},
	m: {
		id: 'm',
		name: 'Gate Security',
		description: 'The room hums with the soft buzz of monitors, each flickering with live surveillance feeds from across campus. Radios crackle with occasional chatter, punctuated by the clicking of keyboards. A faint smell of dust and electronics hangs in the air, hinting at constant vigilance.',
		neighbors: { up: 'l', right: 'n' }
	},
	n: {
		id: 'n',
		name: 'Library',
		description: 'Tall shelves rise into the air, stacked with books whose spines tell stories of knowledge and time. The space feels hushed, the soft rustle of pages and footsteps the only sounds allowed here. Sunlight filters through high windows, casting warm pools of light perfect for study or reflection.',
		neighbors: { left: 'm', right: 'o' }
	},
	o: {
		id: 'o',
		name: 'Mechanical Block',
		description: 'The sharp metallic smell of oil and iron dominates the air, accompanied by the whir of machines in constant use. Half-built devices and blueprints scatter across workbenches, evidence of tireless tinkering. Sparks sometimes flash in the corner, where a student tests a new creation.',
		neighbors: { left: 'n', up: 'p' }
	},
	p: {
		id: 'p',
		name: 'Basketball Court',
		description: 'The squeak of shoes against polished wood echoes loudly with every step. The rhythmic thud of basketballs punctuates the air, mingling with the faint echo of cheers from past games. Bright lights overhead give the court an almost theatrical atmosphere, ready for the next match.',
		neighbors: { down: 'o', up: 'q' }
	},
	q: {
		id: 'q',
		name: 'Cricket Nets',
		description: 'Green nets rise high around the dusty pitch, swaying slightly in the breeze. The sound of bat striking ball rings out, followed by the thud of feet against the ground. The area smells of dry grass and chalk powder, the air alive with focus and training energy.',
		neighbors: { down: 'p', left: 'i' }
	}
}


export const useGameStore = defineStore('game', {
	state: () => {
		// Load last room from localStorage
		const storedRoomId = localStorage.getItem('currentRoomId') || 'a'
		return {
			currentRoom: rooms[storedRoomId],
		}
	},
	actions: {
		move(direction: 'up' | 'down' | 'left' | 'right') {
			const nextId = this.currentRoom.neighbors[direction]
			if (nextId) {
				this.currentRoom = rooms[nextId]
				this._persist()
			}
		},

		resetGame() {
			this.currentRoom = rooms['start']
			this._persist()
		},

		// persistence helpers
		_persist() {
			localStorage.setItem('currentRoomId', this.currentRoom.id)
		},
	},
})
