export const quizBank = {
  "00-orientation": [
    {
      "question": "Why does an expert solver draw the free-body diagram before choosing an equation rather than after?",
      "options": [
        "Because the diagram fixes which forces act and their signs, which determines which equation and components are even valid to write",
        "Because diagrams are required for grading and the equation is optional",
        "Because the equation cannot be looked up until the answer is already known"
      ],
      "answer": 0,
      "explanation": "The diagram-first choice is right because forces, signs, and components define which law can be written. The grading-only answer fails because the diagram is a reasoning constraint, not a cosmetic requirement."
    },
    {
      "question": "In ΣF = ma, what does the left side actually require you to include?",
      "options": [
        "Only the largest single force on the object",
        "Every force crossing the chosen system boundary, added as vectors along the frame's axis",
        "The forces the object exerts on its surroundings"
      ],
      "answer": 1,
      "explanation": "The system-boundary answer is right because the left side of Sigma F is the vector sum of outside forces on the chosen object. The largest-force option fails because a small opposing force can change the net force and acceleration."
    },
    {
      "question": "You tilt a frictionless ramp from 20° to 40°. What happens to the block's acceleration along the slope, and why?",
      "options": [
        "It stays the same because the block's mass did not change",
        "It decreases because the normal force grows with steeper angles",
        "It increases because the gravity component along the slope grows with the angle"
      ],
      "answer": 2,
      "explanation": "The acceleration grows because the along-slope component of gravity increases with ramp angle on a frictionless incline. The unchanged-mass answer fails because mass cancels from g sin theta, while angle still changes the component."
    },
    {
      "question": "Why is matching units on both sides of an equation a genuine correctness check and not just bookkeeping?",
      "options": [
        "Because an equation whose two sides reduce to different units cannot be physically valid, so a unit mismatch flags a setup error before any arithmetic",
        "Because units only matter when the final answer is reported to a grader",
        "Because converting to SI always makes the numbers come out as whole values"
      ],
      "answer": 0,
      "explanation": "The unit check is right because mismatched dimensions prove an equation cannot describe one physical quantity. The SI-whole-number option fails because SI conversion can leave awkward numbers and cannot repair a wrong setup."
    },
    {
      "question": "A cart and a hanging weight are joined by a string, but a student analyzes each as a separate, isolated system. Why can a clean free-body diagram still give the wrong answer?",
      "options": [
        "Because free-body diagrams are only valid for a single object and never for moving systems",
        "Because the string couples the two objects, so the correct boundary includes both; splitting them omits the shared constraint that links their accelerations",
        "Because hanging weights have no forces acting on them"
      ],
      "answer": 1,
      "explanation": "The string-coupling answer is right because the cart and hanging mass share one acceleration constraint through the string. The single-object-only answer fails because free-body diagrams work for one object, but the linked equations must include the constraint."
    },
    {
      "question": "Setting a ramp angle to 0° in your acceleration equation should predict no motion. What role does this limiting case play?",
      "options": [
        "It replaces the need for any measurement, since limiting cases are always exact",
        "It is a sanity check: a correct equation must reproduce a known simple result, so failing it reveals an error in the setup",
        "It proves friction is zero on every surface"
      ],
      "answer": 1,
      "explanation": "The limiting-case answer is right because a correct ramp equation must return the known flat-ramp result. The measurement-replacement answer fails because limiting cases catch setup errors; they do not replace experimental checks."
    },
    {
      "question": "Why does the solving loop fix the system boundary and units before writing the governing law, rather than reaching for the formula first?",
      "options": [
        "Because the formula determines which object to study, so it must come first",
        "Because most errors come from including the wrong forces or mismatched units, and the law can only be written correctly once those are settled",
        "Because the order of the steps has no effect on the final answer"
      ],
      "answer": 1,
      "explanation": "The boundary-and-units step is right because forces and dimensions determine whether a governing law applies. The formula-first answer fails because a formula cannot choose the physical system or detect missing forces."
    }
  ],
  "01-units-vectors": [
    {
      "question": "You walk 30 m east, then 40 m north. Why is your displacement 50 m and not 70 m?",
      "options": [
        "Because measurement error always removes about 20 m from a two-leg path",
        "Because displacement adds perpendicular components by the Pythagorean rule, sqrt(30^2 + 40^2), while 70 m would only hold if both legs pointed the same way",
        "Because north distances count for less than east distances in SI units"
      ],
      "answer": 1,
      "explanation": "The Pythagorean answer is right because perpendicular displacement components combine as a right triangle. The 70 m answer fails because it adds path length, which only equals displacement when both legs point in the same direction."
    },
    {
      "question": "You rotate your coordinate axes by 20 degrees while a force stays physically still. What happens to its components and its magnitude?",
      "options": [
        "Both components and the magnitude change, since rotating the axes rotates the force",
        "The components A_x and A_y change, but the magnitude sqrt(A_x^2 + A_y^2) stays the same",
        "Neither the components nor the magnitude change, because the force did not move"
      ],
      "answer": 1,
      "explanation": "The component-change answer is right because rotating axes changes projections while leaving the vector's length fixed. The both-change answer fails because the physical force did not rotate, only the coordinate description did."
    },
    {
      "question": "Why must A_x and A_y carry the same physical unit as the vector A itself?",
      "options": [
        "Because they are projections of A onto axes, and cos(theta) and sin(theta) are dimensionless multipliers",
        "Because SI rules require every coordinate to be measured in meters",
        "Because components are defined as ratios, so they inherit units from the angle"
      ],
      "answer": 0,
      "explanation": "The projection answer is right because components are the original vector multiplied by dimensionless trig factors. The meters-only option fails because components can be newtons, meters per second, or any unit the vector carries."
    },
    {
      "question": "A force of 10 N points at 37 degrees above horizontal, giving components 8 N and 6 N. What does recomputing sqrt(8^2 + 6^2) = 10 N confirm?",
      "options": [
        "That the force was actually 10 N all along and the decomposition lost no information",
        "That horizontal forces are always stronger than vertical ones",
        "That the angle must have been exactly 45 degrees"
      ],
      "answer": 0,
      "explanation": "The recomputation confirms that the 8 N and 6 N components preserve the original 10 N vector magnitude. The 45 degree answer fails because equal components would signal 45 degrees, while 8 and 6 do not."
    },
    {
      "question": "Two students place their x-axis along different directions and get different A_x and A_y for the same force, yet they agree on one number. Which number, and why?",
      "options": [
        "The angle theta, because angles are absolute in physics",
        "The component A_x, because the x-axis is always horizontal",
        "The magnitude |A|, because length is invariant under rotation of the axes while components are not"
      ],
      "answer": 2,
      "explanation": "The magnitude answer is right because vector length is invariant under coordinate rotation. The angle-is-absolute option fails because angles are measured relative to chosen axes, so they shift when the axes rotate."
    },
    {
      "question": "An order-of-magnitude estimate puts a ream of 1000 sheets, each about 0.1 mm thick, at roughly 10 cm tall. What is the main value of doing this before measuring?",
      "options": [
        "It gives the exact stack height to the nearest millimeter",
        "It brackets the expected scale so a wildly wrong measurement stands out immediately",
        "It replaces the need for any real measurement"
      ],
      "answer": 1,
      "explanation": "The scale-bracket answer is right because an order estimate catches measurements that are off by factors of ten. The exact-height answer fails because rough sheet thickness and count cannot justify millimeter precision."
    },
    {
      "question": "Why is reporting a paced-off campus distance as 250.0 m a mistake even when the component arithmetic gives that value?",
      "options": [
        "Because displacement can never end in a zero digit",
        "Because the trailing decimal claims a precision the rough pacing inputs never had",
        "Because distances must always be rounded down to the nearest 10 m"
      ],
      "answer": 1,
      "explanation": "The precision answer is right because 250.0 m claims tenths-of-a-meter certainty from rough pacing data. The trailing-zero option fails because zeros are allowed when the measurement method supports that precision."
    }
  ],
  "02-kinematics": [
    {
      "question": "A ball is thrown horizontally off a table at the same instant another is dropped straight down from the same height. Which lands first?",
      "options": [
        "The dropped ball, because it has no horizontal motion to slow it down",
        "They land at the same time, because vertical fall depends only on gravity and height, not horizontal speed",
        "The thrown ball, because its total speed is greater"
      ],
      "answer": 1,
      "explanation": "They land together because vertical motion depends on height, gravity, and initial vertical velocity, not horizontal speed. The dropped-first option fails because horizontal motion does not slow the vertical fall in the no-drag model."
    },
    {
      "question": "Why does the position-versus-time graph curve (become a parabola) under constant acceleration instead of staying a straight line?",
      "options": [
        "Because velocity keeps increasing, so each second adds more distance than the previous one",
        "Because acceleration keeps increasing over time",
        "Because position and time are unrelated under acceleration"
      ],
      "answer": 0,
      "explanation": "The graph curves because constant acceleration makes velocity change linearly, so later equal time intervals add more position. The increasing-acceleration option fails because a parabola already appears when acceleration is constant."
    },
    {
      "question": "On a velocity-versus-time graph for constant acceleration, what does the slope of the line represent?",
      "options": [
        "The total distance traveled",
        "The acceleration",
        "The starting position"
      ],
      "answer": 1,
      "explanation": "The slope answer is right because the slope of velocity versus time is delta v over delta t, which defines acceleration. The distance-traveled option fails because distance is the area under the velocity graph."
    },
    {
      "question": "A real coffee filter dropped from a height does not obey x = ½a t² for long. What assumption breaks?",
      "options": [
        "Gravity stops acting once the filter moves",
        "Acceleration is no longer constant, because air drag grows with speed until the filter reaches terminal velocity",
        "Position can no longer be measured along a single axis"
      ],
      "answer": 1,
      "explanation": "The drag answer is right because air resistance grows with speed and makes acceleration change toward terminal velocity. The gravity-stops option fails because gravity still acts even when drag balances it."
    },
    {
      "question": "The equation v² = v0² + 2a(x − x0) contains no time variable. Why is that useful?",
      "options": [
        "It lets you relate speed and distance directly without knowing how long the motion took",
        "It proves that time does not affect motion",
        "It only works when acceleration is zero"
      ],
      "answer": 0,
      "explanation": "The time-free equation is useful because it connects speed and displacement directly under constant acceleration. The time-does-not-matter option fails because time still governs the motion; this equation has algebraically eliminated it."
    },
    {
      "question": "For a projectile launched at a fixed speed, why does treating it as a perfect parabola overstate its range in real air?",
      "options": [
        "Air resistance removes energy and curves the path short of the drag-free parabola",
        "Gravity is stronger on faster objects",
        "The horizontal and vertical motions become dependent in a vacuum"
      ],
      "answer": 0,
      "explanation": "The air-resistance answer is right because drag drains mechanical energy and shortens the range relative to a vacuum parabola. The stronger-gravity option fails because gravity is not larger for faster projectiles."
    },
    {
      "question": "Two balls of different mass but the same size and shape are dropped together with negligible air resistance. What does constant-acceleration kinematics predict?",
      "options": [
        "The heavier ball accelerates faster because gravity pulls it harder",
        "Both accelerate at the same rate, because gravitational acceleration is independent of mass",
        "The lighter ball reaches the ground first"
      ],
      "answer": 1,
      "explanation": "The equal-acceleration answer is right because gravitational acceleration is independent of mass when drag is negligible. The heavier-faster option fails because the larger gravitational force is matched by larger inertia."
    }
  ],
  "03-newton-laws": [
    {
      "question": "A 2 kg cart feels a 6 N push forward and 2 N of friction backward. What is its acceleration?",
      "options": [
        "3 m/s^2, using the full 6 N push",
        "2 m/s^2, using the 4 N net force divided by mass",
        "4 m/s^2, equal to the net force in newtons"
      ],
      "answer": 1,
      "explanation": "The 2 m/s^2 answer is right because the net force is 6 N minus 2 N, then divided by 2 kg. The 3 m/s^2 answer fails because it ignores the backward friction force."
    },
    {
      "question": "You push a crate across the floor and it pushes back on your hands with an equal and opposite force. Why does the crate still accelerate forward?",
      "options": [
        "The two forces act on different bodies, so they never cancel on the crate; only the forces on the crate set its acceleration",
        "Your push is slightly larger than the crate's reaction, leaving a surplus",
        "The reaction force is delayed, so the crate moves before it arrives"
      ],
      "answer": 0,
      "explanation": "The different-bodies answer is right because third-law partners act on separate objects and cannot cancel on the crate. The larger-push option fails because Newton's third law makes the hand and crate forces equal in size."
    },
    {
      "question": "While an elevator accelerates upward, a bathroom scale under your feet reads more than your weight. What does the extra reading measure?",
      "options": [
        "Your increased mass while accelerating",
        "The normal force from the floor, which must exceed mg to produce upward acceleration",
        "The downward pull of gravity, which grows with speed"
      ],
      "answer": 1,
      "explanation": "The normal-force answer is right because an upward acceleration requires the floor's push to exceed mg. The increased-mass option fails because acceleration changes the net force, not the person's mass."
    },
    {
      "question": "A hockey puck slides across frictionless ice at constant velocity with no one touching it. What does Newton's first law say about the net force on it?",
      "options": [
        "The net force is zero, because constant velocity means no acceleration",
        "A small forward force keeps it moving",
        "Its momentum supplies a force that sustains the motion"
      ],
      "answer": 0,
      "explanation": "Zero net force is right because constant velocity means acceleration is zero, so Sigma F must be zero. The small-forward-force option fails because a continuing force would create acceleration on frictionless ice."
    },
    {
      "question": "Under the same net force, you replace a cart with one of double the mass. What happens to its acceleration?",
      "options": [
        "It doubles, because heavier carts respond more strongly",
        "It stays the same, because net force alone sets acceleration",
        "It roughly halves, because acceleration is net force divided by mass"
      ],
      "answer": 2,
      "explanation": "The acceleration halves because a = Fnet/m and the same net force acts on twice the mass. The doubles option fails because greater mass resists acceleration more, not less."
    },
    {
      "question": "Sitting in a sharply braking bus, you feel thrown forward as if pushed. Why is there no real forward force on you?",
      "options": [
        "The bus exerts a forward force on every passenger when it brakes",
        "Your inertia keeps you at the old velocity while the bus slows; the bus frame is non-inertial, so the felt push is apparent, not a real force",
        "Friction from the seat pushes you forward during braking"
      ],
      "answer": 1,
      "explanation": "The inertia answer is right because the bus frame accelerates while your body tends to keep its old velocity. The seat-friction option fails because seat friction during braking acts backward on you, not forward."
    },
    {
      "question": "A block rests on a flat table. Which pair of forces is a genuine Newton third-law action-reaction pair?",
      "options": [
        "The block's weight from Earth and the table's normal force on the block",
        "Earth's gravitational pull on the block and the block's gravitational pull on Earth",
        "The block's weight and the friction holding it in place"
      ],
      "answer": 1,
      "explanation": "The Earth-block pair is right because those two gravitational forces act on different bodies in opposite directions. The weight-normal option fails because both forces act on the block, so they are not a third-law pair."
    }
  ],
  "04-energy-momentum": [
    {
      "question": "Why can you find the speeds after a two-cart collision without ever measuring the force between the carts?",
      "options": [
        "Because the contact force is always negligible compared to gravity",
        "Because the carts exert equal and opposite forces for the same time, so their momentum changes cancel and total momentum is fixed",
        "Because kinetic energy is always conserved, which alone determines both exit speeds"
      ],
      "answer": 1,
      "explanation": "Momentum conservation is right because the internal collision forces are equal and opposite over the same time. The negligible-contact-force option fails because the contact force can be large while still canceling within the two-cart system."
    },
    {
      "question": "A collision conserves momentum but loses kinetic energy. What does this tell you?",
      "options": [
        "The collision is inelastic, with some kinetic energy converted to heat and deformation",
        "The calculation must contain an error, since both quantities are always conserved together",
        "An external force acted, which is why momentum still held but energy did not"
      ],
      "answer": 0,
      "explanation": "The inelastic answer is right because lost kinetic energy becomes heat, sound, or deformation while momentum remains conserved. The calculation-error option fails because momentum and kinetic energy are conserved under different conditions."
    },
    {
      "question": "You catch a fast ball and instinctively pull your hands back. Why does this reduce the force on your hands?",
      "options": [
        "It reduces the ball's change in momentum, so less force is needed to stop it",
        "The change in momentum is fixed, so lengthening the stopping time Δt lowers the peak force F = Δp/Δt",
        "It converts the ball's momentum into kinetic energy, which your hands absorb more easily"
      ],
      "answer": 1,
      "explanation": "The longer-time answer is right because the ball's momentum change is almost fixed, so increasing stopping time lowers average force. The reduced-momentum-change option fails because the ball still must go from fast to stopped."
    },
    {
      "question": "In a head-on elastic collision between two equal masses, one moving and one at rest, what happens?",
      "options": [
        "Both objects move off together at half the original speed",
        "The moving object stops and the struck object leaves at the original speed, swapping velocities",
        "Both objects bounce back along their incoming directions at the original speed"
      ],
      "answer": 1,
      "explanation": "The velocity-swap answer is right for equal masses in a head-on elastic collision with momentum and kinetic energy conserved. The move-together answer fails because sticking together would be inelastic and lose kinetic energy."
    },
    {
      "question": "Tracking just one cart through a collision, you find its momentum changed. Does this violate conservation of momentum?",
      "options": [
        "Yes, momentum must be conserved for every object individually",
        "No, a single cart is not an isolated system; its partner exerted an external force on it, while the two-cart total is conserved",
        "Yes, unless the collision was perfectly elastic"
      ],
      "answer": 1,
      "explanation": "The isolated-system answer is right because one cart exchanges momentum with its partner while the pair's total stays fixed. The individually-conserved option fails because conservation applies to the isolated system, not each object."
    },
    {
      "question": "Why is it wrong to apply kinetic-energy conservation to a crash where two cars lock together?",
      "options": [
        "Because momentum is not conserved when cars deform, so neither equation applies",
        "Because a locking crash is inelastic, so some kinetic energy is lost and assuming it is conserved overestimates the exit speed",
        "Because kinetic energy conservation only works when the masses are equal"
      ],
      "answer": 1,
      "explanation": "The inelastic-crash answer is right because locked cars convert kinetic energy into deformation and heat. The no-momentum option fails because total momentum can still be conserved during deformation if external impulse is negligible."
    },
    {
      "question": "For a fixed change in momentum, what does increasing the contact time Δt do to the average force, and why do airbags exploit this?",
      "options": [
        "It raises the force, so airbags shorten the stopping time to spread the load",
        "It lowers the force, since F = Δp/Δt, so airbags lengthen the stopping time to reduce peak force on the body",
        "It leaves the force unchanged, since impulse depends only on Δp"
      ],
      "answer": 1,
      "explanation": "The force drops because impulse equals delta p and spreading that impulse over more time lowers average force. The raises-force option fails because shortening, not lengthening, the stopping time increases force."
    }
  ],
  "05-rotation": [
    {
      "question": "A spinning skater pulls her arms in and speeds up with no one pushing her. Why does the angular speed rise?",
      "options": [
        "External torque from her muscles adds angular momentum to the system",
        "With no external torque, L = I omega is conserved, so reducing the moment of inertia must raise omega",
        "Her rotational kinetic energy is conserved, which forces the speed up"
      ],
      "answer": 1,
      "explanation": "The conserved-angular-momentum answer is right because smaller I requires larger omega when external torque is absent. The muscle-torque option fails because internal muscle forces do not add angular momentum to the whole skater system."
    },
    {
      "question": "Why does pushing a door at its outer edge open it more easily than pushing near the hinge with the same force?",
      "options": [
        "The outer edge has more mass, so it responds to less force",
        "Torque is r F sin theta, and a larger lever arm r produces a larger torque for the same force",
        "Friction at the hinge is lower when you push farther away"
      ],
      "answer": 1,
      "explanation": "The torque answer is right because tau = r F sin theta grows with lever arm for the same force. The more-mass option fails because the door's mass did not change when the push point moved outward."
    },
    {
      "question": "What does the moment of inertia I = sum of m r^2 actually measure for a rotating body?",
      "options": [
        "How much the body's mass distribution resists changes in its spin",
        "The total angular momentum the body currently carries",
        "The torque required to hold the body still"
      ],
      "answer": 0,
      "explanation": "The resistance-to-spin answer is right because m r^2 weights mass farther from the axis more strongly. The angular-momentum option fails because L also depends on angular speed, not just mass distribution."
    },
    {
      "question": "A bike wheel spinning freely on its axle gradually slows to a stop. Why is conservation of angular momentum the wrong tool here?",
      "options": [
        "Angular momentum is never conserved for wheels because they are rigid",
        "Axle friction and air drag apply external torques, so L is not conserved",
        "The wheel's moment of inertia changes as it slows, which removes L"
      ],
      "answer": 1,
      "explanation": "External torque is the issue because axle friction and air drag remove angular momentum from the wheel. The never-conserved option fails because wheels can conserve angular momentum when external torques are negligible."
    },
    {
      "question": "When the skater pulls her arms in, angular momentum stays fixed but rotational kinetic energy 1/2 I omega^2 increases. Where does the extra energy come from?",
      "options": [
        "From the conserved angular momentum converting into energy",
        "From the work the skater does pulling her arms inward against the outward pull of the rotating masses",
        "Energy is not actually conserved during the maneuver"
      ],
      "answer": 1,
      "explanation": "The work answer is right because the skater does work pulling masses inward against the rotational effective outward tendency. The conserved-L-converts option fails because angular momentum is not a store of energy that transforms into kinetic energy."
    },
    {
      "question": "Why is tau = I alpha called the rotational analog of Newton's second law F = m a?",
      "options": [
        "Because torque equals force times mass in rotation",
        "Because torque plays the role of force, moment of inertia the role of mass, and angular acceleration the role of linear acceleration",
        "Because both laws only apply when angular momentum is conserved"
      ],
      "answer": 1,
      "explanation": "The analog answer is right because torque, moment of inertia, and angular acceleration play the rotational roles of force, mass, and acceleration. The force-times-mass option fails because torque is lever arm cross force."
    },
    {
      "question": "If you hand the spinning skater a weight from outside the system, why can you no longer predict her final spin from I omega alone?",
      "options": [
        "The outside weight delivers an external torque, so angular momentum is no longer conserved",
        "Adding mass always stops rotation entirely",
        "Her moment of inertia becomes undefined once mass is added"
      ],
      "answer": 0,
      "explanation": "The external-weight answer is right because receiving a weight from outside changes the system and can deliver angular momentum. The undefined-I option fails because moment of inertia remains defined after mass is added."
    }
  ],
  "06-waves": [
    {
      "question": "Why does the period of an ideal mass-spring oscillator stay the same when you pull the mass twice as far before releasing it?",
      "options": [
        "Because a larger displacement creates a proportionally larger restoring force, so the mass covers the extra distance at a proportionally higher speed and the round trip takes the same time",
        "Because the spring constant k automatically drops when the amplitude increases, cancelling the effect",
        "Because friction removes the extra energy before the first full swing completes"
      ],
      "answer": 0,
      "explanation": "The proportional-restoring-force answer is right for an ideal spring because larger amplitude gives proportionally larger force and speed. The changing-k option fails because the spring constant is fixed in the ideal Hooke-law model."
    },
    {
      "question": "What does the relation ω = √(k/m) tell you about how a stiffer spring changes the motion?",
      "options": [
        "A stiffer spring (larger k) raises the angular frequency, so the oscillation completes cycles faster",
        "A stiffer spring lowers the frequency because more force means slower motion",
        "Stiffness has no effect on frequency, only on amplitude"
      ],
      "answer": 0,
      "explanation": "The stiffer-spring answer is right because omega = sqrt(k/m), so larger k increases angular frequency. The slower-motion option fails because stronger restoring force gives greater acceleration for the same displacement."
    },
    {
      "question": "Why must the solution to ma = -kx be a sinusoid rather than, say, a parabola or a straight line?",
      "options": [
        "Because the equation demands a function whose second derivative is proportional to the negative of itself, and sine and cosine are the functions with that property",
        "Because sinusoids are the only smooth curves that exist in physics",
        "Because the restoring force is constant, which always yields sinusoidal motion"
      ],
      "answer": 0,
      "explanation": "The sinusoid answer is right because sine and cosine have second derivatives equal to negative constants times themselves. The constant-force option fails because ma = -kx is position-dependent, not constant."
    },
    {
      "question": "In the wave relation v = fλ, what stays fixed when a wave passes from one medium into another where it travels slower?",
      "options": [
        "The frequency stays fixed because it is set by the source, so a smaller speed forces a shorter wavelength",
        "The wavelength stays fixed because it is a property of the wave itself",
        "Both frequency and wavelength stay fixed, only the amplitude changes"
      ],
      "answer": 0,
      "explanation": "The frequency-fixed answer is right because the source sets frequency at a boundary while speed and wavelength adjust in the new medium. The fixed-wavelength option fails because v = f lambda forces wavelength to change when speed changes."
    },
    {
      "question": "A standing wave on a string fixed at both ends has nodes that do not move. Why do these nodes appear?",
      "options": [
        "Two waves traveling in opposite directions superpose, and at node points their displacements always cancel through destructive interference",
        "The string is physically clamped at every node by the medium",
        "Energy is absorbed at the nodes, leaving no room for motion"
      ],
      "answer": 0,
      "explanation": "The superposition answer is right because opposite traveling waves cancel at nodes at all times. The clamped-everywhere option fails because only the string ends are physically clamped; interior nodes come from interference."
    },
    {
      "question": "Why does a pendulum's period start to depend on amplitude once you swing it past small angles?",
      "options": [
        "The restoring torque follows sinθ, which only approximates the linear θ for small angles, so large swings break the linear-restoring-force assumption behind constant period",
        "Air resistance grows with angle and slows the swing",
        "The pendulum's mass effectively increases at large angles"
      ],
      "answer": 0,
      "explanation": "The sin-theta answer is right because large pendulum angles break the linear restoring approximation. The air-resistance option can add damping, but it is not the reason the ideal period becomes amplitude-dependent."
    },
    {
      "question": "If you double the hanging mass on a spring without changing the spring, what happens to the oscillation period?",
      "options": [
        "The period increases by a factor of √2, because k is unchanged while m doubles in T = 2π√(m/k)",
        "The period doubles, because period is directly proportional to mass",
        "The period stays the same, because the spring constant compensates"
      ],
      "answer": 0,
      "explanation": "The sqrt-two answer is right because T is proportional to sqrt(m) when k is fixed. The direct-proportional option fails because doubling mass multiplies the period by sqrt(2), not by 2."
    }
  ],
  "07-electricity-magnetism": [
    {
      "question": "Why is the electric field defined as E = F/q rather than just using the force F directly?",
      "options": [
        "Dividing out the test charge leaves a property of the space itself, so the field describes what any charge would feel, not just one probe.",
        "Force is harder to measure than field, so physicists prefer the field for convenience.",
        "The force depends on the source charge while the field does not, so they describe different objects."
      ],
      "answer": 0,
      "explanation": "The field answer is right because dividing force by test charge isolates the source's effect at a point. The convenience answer fails because the definition removes probe dependence, not measurement difficulty."
    },
    {
      "question": "Two point charges sit a distance r apart. If you double r, what happens to the Coulomb force between them?",
      "options": [
        "It halves, since force falls linearly with distance.",
        "It drops to one quarter, since the force falls as 1/r^2.",
        "It stays the same, since the charges are unchanged."
      ],
      "answer": 1,
      "explanation": "The quarter-force answer is right because Coulomb force varies as 1/r^2. The halving option fails because doubling distance spreads the interaction over four times the area scale."
    },
    {
      "question": "What does the relation E = -dV/dx tell you about the connection between field and potential?",
      "options": [
        "The field is largest wherever the potential is largest.",
        "The field points in the direction of steepest decrease of potential, and is strong where the potential changes rapidly over distance.",
        "The field and potential are independent quantities with no fixed relationship."
      ],
      "answer": 1,
      "explanation": "The gradient answer is right because electric field is the negative spatial rate of change of potential. The largest-potential option fails because a flat high potential has zero field."
    },
    {
      "question": "A 5 V charger delivers 2 A to a phone. Why does the power equal P = VI = 10 W rather than just the voltage or current alone?",
      "options": [
        "Power is energy per unit charge times charge per unit time, so multiplying potential difference by current gives energy per unit time.",
        "Power is always the larger of the voltage and current, here the current scaled up.",
        "Power equals voltage alone, and the 2 A only sets how fast the battery fills."
      ],
      "answer": 0,
      "explanation": "The VI answer is right because voltage is energy per charge and current is charge per time, giving energy per time. The voltage-alone option fails because the same 5 V source can deliver different power at different current."
    },
    {
      "question": "Why does the static field-and-potential picture break down for an antenna or transformer?",
      "options": [
        "Because the charges are too small to produce a measurable field.",
        "Because rapidly changing fields couple: a changing electric field makes a magnetic field and vice versa, radiating energy that a static map cannot account for.",
        "Because Ohm's law no longer applies to any moving charge."
      ],
      "answer": 1,
      "explanation": "The coupled-fields answer is right because time-varying electric and magnetic fields generate each other and radiate energy. The too-small-charge option fails because antennas can have strong fields; the missing piece is time variation."
    },
    {
      "question": "The potential V of a point charge falls off as 1/r, but its field E falls off as 1/r^2. What explains the different exponents?",
      "options": [
        "Potential and field are unrelated, so their distance dependence is coincidental.",
        "The field is the spatial rate of change of the potential (E = -dV/dx), and differentiating a 1/r term produces a 1/r^2 term.",
        "Potential is measured in volts and field in newtons, and the unit change introduces the extra power of r."
      ],
      "answer": 1,
      "explanation": "The derivative answer is right because differentiating a 1/r potential gives a field that scales as 1/r^2. The unit-change option fails because units do not create distance dependence."
    },
    {
      "question": "Electric field, electric force, potential, and potential energy are often confused. What distinguishes field and force from potential and potential energy?",
      "options": [
        "Field and force describe the push at a point (a vector), while potential and potential energy describe stored energy per charge and total stored energy (scalars).",
        "They are the same quantities measured in different units.",
        "Field and potential apply only to positive charges, while force and potential energy apply only to negative charges."
      ],
      "answer": 0,
      "explanation": "The vector-scalar distinction is right because field and force include direction, while potential quantities are scalar energy measures. The same-units option fails because these quantities predict different operations and measurements."
    }
  ],
  "08-thermo": [
    {
      "question": "Two sealed flasks hold gas at the same temperature, but one has twice the volume. Why do their molecules have the same average kinetic energy?",
      "options": [
        "Because temperature is defined as average molecular kinetic energy, so equal temperature forces equal average kinetic energy regardless of volume",
        "Because the larger flask holds twice as many molecules, which halves each molecule's energy",
        "Because pressure equalizes between the two flasks through the shared wall"
      ],
      "answer": 0,
      "explanation": "The temperature answer is right because temperature tracks average molecular kinetic energy, independent of container volume. The larger-flask option fails because adding volume or molecules does not halve each molecule's average energy."
    },
    {
      "question": "A bathtub of warm water at 40 C and a spark at 1000 C both touch your hand. Why can the bathtub deliver far more heat?",
      "options": [
        "Because higher temperature always means more total thermal energy is available to transfer",
        "Because heat transferred scales with mass and specific heat through Q = mcΔT, and the tub's huge mass dwarfs the spark's tiny one",
        "Because the spark's heat escapes into the air before it can reach your hand"
      ],
      "answer": 1,
      "explanation": "The mass-and-specific-heat answer is right because total heat transfer depends on mcDeltaT, not temperature alone. The higher-temperature option fails because a tiny hot spark can contain little transferable energy."
    },
    {
      "question": "You compress the air in a sealed bike pump quickly, doing work on the gas with no time for heat to escape. What does the first law ΔU = Q - W predict for the gas temperature?",
      "options": [
        "Temperature stays constant because no heat was added from outside",
        "Temperature falls because the gas does work on the piston",
        "Temperature rises because with Q near zero, the work done on the gas raises its internal energy"
      ],
      "answer": 2,
      "explanation": "The first-law answer is right because rapid compression has little heat exchange and work done on the gas raises internal energy. The no-heat option fails because temperature can rise from work even when Q is near zero."
    },
    {
      "question": "Heat never flows on its own from a cold body to a hot one. Which principle forbids the reverse flow?",
      "options": [
        "The second law, because total entropy of the system plus surroundings cannot decrease in a real process",
        "The conservation of energy, because reverse flow would create energy from nothing",
        "The ideal gas law, because PV = nRT only allows flow toward lower pressure"
      ],
      "answer": 0,
      "explanation": "The second-law answer is right because spontaneous heat flow cannot reduce total entropy. The energy-conservation option fails because reverse heat flow would still conserve energy; it violates entropy increase."
    },
    {
      "question": "Water heats a swimming pool slowly under the sun while nearby sand burns your feet. What property explains the difference?",
      "options": [
        "Sand absorbs more total sunlight than the water surface",
        "Water has a much larger specific heat, so the same absorbed energy raises its temperature far less",
        "The pool is deeper, so its surface stays cooler by conduction"
      ],
      "answer": 1,
      "explanation": "The specific-heat answer is right because water needs far more energy per kilogram per degree than sand. The deeper-pool option may affect details, but the material property explains the temperature rise difference."
    },
    {
      "question": "The ideal gas law PV = nRT describes a gas well at room conditions but fails near its boiling point. Which changed assumption causes the failure?",
      "options": [
        "Temperature stops being proportional to molecular kinetic energy at low temperatures",
        "Molecules crowd close enough that their mutual attraction and finite size matter, which the law ignores",
        "The number of moles n changes as the gas cools"
      ],
      "answer": 1,
      "explanation": "The molecular-interaction answer is right because near condensation, attractions and finite molecular volume matter. The kinetic-temperature option fails because temperature still relates to molecular motion; the ideal-gas assumptions fail."
    },
    {
      "question": "In a horizontal pipe that narrows, the fluid speeds up where the pipe is narrow. What does Bernoulli's relation say happens to the pressure there?",
      "options": [
        "Pressure rises because the fluid is squeezed into a smaller area",
        "Pressure stays the same because the same fluid passes every cross-section",
        "Pressure falls because faster flow carries more kinetic energy, leaving less for the pressure term along the streamline"
      ],
      "answer": 2,
      "explanation": "The pressure-drop answer is right because Bernoulli trades pressure energy for kinetic energy in the narrow faster section. The squeezed-pressure option fails because steady ideal flow is not simple static compression."
    }
  ],
  "i0-calculus-toolkit": [
    {
      "question": "Why is acceleration the second derivative of position rather than a separate measured quantity?",
      "options": [
        "Because acceleration is defined as the rate of change of velocity, and velocity is already the rate of change of position, so differentiating position twice yields it",
        "Because acceleration and position are measured by different sensors that must be averaged together",
        "Because integration of position produces acceleration directly"
      ],
      "answer": 0,
      "explanation": "The second-derivative answer is right because velocity is dx/dt and acceleration is d/dt of velocity. The integration option fails because integrating position does not produce acceleration."
    },
    {
      "question": "A lab cart's position graph has a sharp corner where it suddenly reverses. What does this corner imply about its velocity and acceleration there?",
      "options": [
        "Velocity stays smooth while acceleration is zero at the corner",
        "Velocity is discontinuous and acceleration spikes, because the slope of position jumps at a corner",
        "Both velocity and acceleration are undefined everywhere on the graph"
      ],
      "answer": 1,
      "explanation": "The discontinuity answer is right because a corner means the position slope jumps, so velocity changes abruptly and acceleration spikes. The smooth-velocity option fails because slope cannot stay smooth through a sharp corner."
    },
    {
      "question": "The fundamental theorem of calculus states ∫ₐᵇ (df/dt) dt = f(b) - f(a). What physical claim does this make about velocity and distance?",
      "options": [
        "Distance traveled depends only on the average speed, never on the path",
        "Integrating velocity over an interval gives exactly the net change in position over that interval",
        "Velocity must be constant for the integral to equal a position change"
      ],
      "answer": 1,
      "explanation": "The net-position-change answer is right because integrating velocity accumulates infinitesimal changes in position. The constant-velocity option fails because the theorem works for varying velocity as well."
    },
    {
      "question": "Why does differentiating a noisy GPS position signal produce a wildly unreliable velocity, while integrating it stays well-behaved?",
      "options": [
        "Differentiation amplifies small rapid fluctuations because it divides differences by a tiny Δt, while integration averages fluctuations out",
        "Integration always discards noise by design, so it cannot be affected",
        "GPS noise only appears in velocity sensors, not position sensors"
      ],
      "answer": 0,
      "explanation": "The noise answer is right because differencing over small Delta t magnifies jitter, while integration averages signed fluctuations. The noise-discarding option fails because integration can reduce random noise but cannot erase bias by design."
    },
    {
      "question": "For a cart on a ramp, the along-ramp acceleration is g sin θ. What happens to the velocity-versus-time graph when you double the ramp angle from a small θ?",
      "options": [
        "The graph stays flat because acceleration does not depend on angle",
        "The graph's slope steepens because sin θ grows, giving a larger constant acceleration",
        "The graph curves into a parabola because velocity becomes quadratic in time"
      ],
      "answer": 1,
      "explanation": "The steeper-slope answer is right because velocity-time slope equals acceleration and g sin theta grows for small angle increases. The parabola option fails because velocity is linear in time under constant acceleration."
    },
    {
      "question": "Integrating acceleration to recover velocity requires a constant of integration. What physical information does that constant carry?",
      "options": [
        "The mass of the object being tracked",
        "The initial velocity, since without an initial condition every accumulated velocity is shifted by an unknown amount",
        "The total distance the object will eventually travel"
      ],
      "answer": 1,
      "explanation": "The initial-velocity answer is right because integration gives a family of velocity curves shifted by a constant. The mass option fails because mass is not determined by integrating acceleration."
    },
    {
      "question": "A flux integral ∮E·dA sums a field through a closed surface. Why does the dot product appear instead of just the field magnitude?",
      "options": [
        "Because only the component of the field perpendicular to the surface passes through it, and the dot product extracts that component",
        "Because the dot product converts the field into a scalar distance",
        "Because flux requires multiplying the field by the surface temperature"
      ],
      "answer": 0,
      "explanation": "The perpendicular-component answer is right because flux counts field crossing the surface, not field sliding along it. The scalar-distance option fails because the dot product projects direction; it does not create a distance."
    }
  ],
  "i1-lagrangian": [
    {
      "question": "Why does the Lagrangian use L = T - V (kinetic minus potential) rather than T + V (the total energy)?",
      "options": [
        "Because T + V is the total energy, and making energy stationary along a path would just hold it constant, while T - V is the combination whose stationary action reproduces F = ma.",
        "Because subtracting V keeps the Lagrangian small enough that the action integral converges.",
        "Because potential energy is always negative, so subtracting it adds a positive correction to the motion."
      ],
      "answer": 0,
      "explanation": "The T minus V answer is right because stationary action built from L = T - V reproduces Newton's equations. The total-energy option fails because holding T + V constant is a conservation statement, not the variational rule for the path."
    },
    {
      "question": "What does it mean physically that a coordinate q is absent from the Lagrangian (L depends on q̇ but not q)?",
      "options": [
        "It means the system has no kinetic energy in that direction.",
        "It means the generalized momentum ∂L/∂q̇ conjugate to q is conserved, because the Euler-Lagrange equation reduces to d/dt(∂L/∂q̇) = 0.",
        "It means q can be ignored entirely and the system has one fewer degree of freedom."
      ],
      "answer": 1,
      "explanation": "The conserved-momentum answer is right because absence of q makes the Euler-Lagrange equation set d/dt of conjugate momentum to zero. The no-kinetic-energy option fails because q can affect motion through qdot even if q itself is absent."
    },
    {
      "question": "For a simple pendulum, why can you write its equation of motion without ever computing the string tension?",
      "options": [
        "Because the tension is negligibly small compared to gravity for a light bob.",
        "Because the angle θ already enforces the fixed-length constraint, so the tension does no work along the allowed motion and drops out of the energy-based equations.",
        "Because the Lagrangian method secretly averages the tension over a full swing, canceling it out."
      ],
      "answer": 1,
      "explanation": "The constraint-coordinate answer is right because theta already restricts the bob to the circle, where tension does no virtual work. The tiny-tension option fails because tension can be large yet still drop out of the allowed-coordinate equation."
    },
    {
      "question": "Calling the principle 'least action' can mislead. What is actually true of the path a system follows?",
      "options": [
        "The action is always the global minimum over every conceivable path.",
        "The action is stationary (δS = 0), which may be a minimum or a saddle point; near focal points the true path is a saddle, not a minimum.",
        "The action is always maximized to spread the motion over the longest possible time."
      ],
      "answer": 1,
      "explanation": "The stationary-action answer is right because delta S = 0 can be a minimum, maximum, or saddle. The global-minimum option fails because some physical paths are stationary saddles rather than least paths."
    },
    {
      "question": "A bead slides on a wire shaped so it loops back through the same height. If you replace the wire's shape with a steeper drop but keep the same endpoints, what changes in the Lagrangian treatment?",
      "options": [
        "Nothing changes, because the Lagrangian only depends on the endpoints, not the path.",
        "The potential V(q) along the allowed coordinate changes, so the ∂L/∂q term in the Euler-Lagrange equation changes and predicts a different acceleration profile.",
        "The kinetic energy T must be recomputed from scratch because the bead's mass effectively changes on a steeper wire."
      ],
      "answer": 1,
      "explanation": "The changed-potential answer is right because the wire shape changes height as a function of the coordinate and therefore changes V(q). The endpoints-only option fails because the path constraint affects the equation of motion."
    },
    {
      "question": "Why does the standard Euler-Lagrange recipe fail for a block sliding with kinetic friction, and what is the fix?",
      "options": [
        "It fails because friction has no potential energy function, so the force cannot be written as -∂V/∂q; you must add a dissipation term or return to force balance.",
        "It fails because friction makes the action infinite, so the integral cannot be defined at all.",
        "It does not fail; friction is automatically captured by the kinetic energy term T."
      ],
      "answer": 0,
      "explanation": "The friction answer is right because kinetic friction is nonconservative and lacks a potential V(q). The automatic-T option fails because kinetic energy alone cannot encode dissipative force."
    },
    {
      "question": "In Cartesian coordinates, what should the Euler-Lagrange equation for L = T - V reduce to, and why is this a useful check?",
      "options": [
        "It should reduce to conservation of energy, confirming the Lagrangian was built correctly.",
        "It should reduce to Newton's F = ma, since mẍ = -∂V/∂x falls out directly, giving a sanity check that your energies were written correctly.",
        "It should reduce to S = 0, confirming the action vanishes on the true path."
      ],
      "answer": 1,
      "explanation": "The Newton-check answer is right because in Cartesian coordinates the Euler-Lagrange equation gives m xddot = -dV/dx. The energy-conservation option fails because conservation may follow later, but the equation of motion is the direct check."
    }
  ],
  "i2-fluids": [
    {
      "question": "In a horizontal pipe that narrows, why does the fluid pressure drop in the narrow throat?",
      "options": [
        "The fluid speeds up there by continuity, so kinetic energy rises and pressure must fall to keep the Bernoulli sum constant",
        "Narrow walls physically squeeze the fluid molecules closer, raising their temperature and lowering pressure",
        "Less fluid passes through the throat each second, so there is less push on the walls"
      ],
      "answer": 0,
      "explanation": "The Bernoulli answer is right because continuity raises speed in the throat and the pressure term falls to conserve energy per volume. The squeeze-temperature option fails because the model treats steady incompressible flow, not heating by wall compression."
    },
    {
      "question": "What does the continuity equation A1 v1 = A2 v2 express physically for an incompressible fluid?",
      "options": [
        "That pressure is conserved along the pipe",
        "That the same volume of fluid per second passes every cross-section, so smaller area forces higher speed",
        "That faster flow always carries more mass than slower flow"
      ],
      "answer": 1,
      "explanation": "The equal-volume-flow answer is right because incompressibility keeps volume per second the same through each cross-section. The pressure-conserved option fails because pressure can change while flow rate stays continuous."
    },
    {
      "question": "Bernoulli's equation holds along a streamline for steady, incompressible flow with no friction. What goes wrong if you apply it to water flowing through a long, thin, viscous pipe?",
      "options": [
        "Continuity stops holding, so the speeds become unpredictable",
        "Nothing changes, since Bernoulli already includes viscous drag",
        "Viscous drag bleeds away pressure that the energy budget never accounts for, so Bernoulli over-predicts the downstream pressure"
      ],
      "answer": 2,
      "explanation": "The viscous-loss answer is right because friction converts mechanical energy to heat and drains pressure along the pipe. The continuity-stops option fails because mass continuity can still hold in viscous flow."
    },
    {
      "question": "A spinning ball moving through air curves toward the side where the surrounding air moves faster. Which principle explains the sideways force?",
      "options": [
        "Faster air on one side has lower pressure, so the higher pressure on the slow side pushes the ball sideways",
        "Spin adds mass to one side of the ball, pulling it down by gravity",
        "The ball heats the air on one side, and hot air rises and lifts it"
      ],
      "answer": 0,
      "explanation": "The lower-pressure-side answer is right because faster air has lower pressure, creating a sideways pressure imbalance. The added-mass option fails because spin changes airflow, not the ball's mass distribution."
    },
    {
      "question": "Water enters a pipe at 2 m/s where the area is 4 cm^2 and reaches a throat of area 1 cm^2. What is the throat speed, and why?",
      "options": [
        "8 m/s, because continuity requires A1 v1 = A2 v2, so the speed scales up by the area ratio 4 to 1",
        "2 m/s, because an incompressible fluid keeps the same speed everywhere",
        "0.5 m/s, because a narrower opening slows the fluid down"
      ],
      "answer": 0,
      "explanation": "The 8 m/s answer is right because shrinking area by four requires speed to rise by four for the same flow rate. The same-speed option fails because equal speed would reduce the volume crossing the throat."
    },
    {
      "question": "Why does the gravitational term rho g h appear in Bernoulli's equation?",
      "options": [
        "It corrects for the fluid's viscosity at different heights",
        "It accounts for the gravitational potential energy per unit volume of the fluid parcel, which trades off against pressure and kinetic energy",
        "It measures the friction between the fluid and the pipe wall"
      ],
      "answer": 1,
      "explanation": "The gravitational-term answer is right because rho g h is gravitational potential energy per unit volume. The viscosity option fails because Bernoulli's rho g h term is not a friction correction."
    },
    {
      "question": "You replace a narrowing pipe section with a widening one while keeping the same inlet flow. What happens to the fluid's speed and pressure downstream?",
      "options": [
        "Both speed and pressure rise, because a wider pipe carries more energy",
        "Speed falls by continuity, so kinetic energy drops and the pressure rises back up",
        "Speed rises and pressure falls, the same as in a narrowing pipe"
      ],
      "answer": 1,
      "explanation": "The widening answer is right because larger area lowers speed, so kinetic energy drops and pressure recovers. The both-rise option fails because at fixed inlet flow the wider section does not speed the fluid up."
    }
  ],
  "i3-circuits": [
    {
      "question": "In a series RC circuit charging from a battery, why does the capacitor voltage approach the source exponentially rather than at a constant rate?",
      "options": [
        "Because the charging current shrinks as the capacitor voltage opposes the battery, so the rate of climb is proportional to the remaining gap",
        "Because the resistor heats up and its resistance falls as charge accumulates",
        "Because the battery EMF decreases steadily as it delivers charge"
      ],
      "answer": 0,
      "explanation": "The exponential answer is right because current is proportional to the remaining voltage gap across the resistor. The resistor-heating option fails because the standard RC curve comes from charge buildup, not changing resistance."
    },
    {
      "question": "Doubling the resistance in a series RC charging circuit changes which quantities?",
      "options": [
        "The final capacitor voltage doubles while the time constant stays fixed",
        "The time constant doubles while the final capacitor voltage stays at the source value",
        "Both the final voltage and the time constant are halved"
      ],
      "answer": 1,
      "explanation": "The time-constant answer is right because tau = RC doubles with R while final capacitor voltage equals the source. The final-voltage-doubles option fails because a larger resistor slows charging but does not change the battery voltage reached."
    },
    {
      "question": "Why can the voltage across a capacitor not jump instantly to the battery value when the switch closes?",
      "options": [
        "Because Kirchhoff's voltage law forbids any voltage from changing in a loop",
        "Because charging the plates requires moving charge through a finite resistance, and I = dQ/dt stays finite, so charge and voltage build gradually",
        "Because the capacitor first discharges fully before it can charge"
      ],
      "answer": 1,
      "explanation": "The finite-current answer is right because capacitor voltage tracks charge, and finite resistance limits dQ/dt. The KVL option fails because Kirchhoff's law still allows time-varying voltages around the loop."
    },
    {
      "question": "What does the time constant tau = RC physically represent for a charging RC circuit?",
      "options": [
        "The time for the capacitor to reach the full source voltage exactly",
        "The time for the capacitor voltage to reach about 63% of its final value",
        "The total charge stored on the capacitor at steady state"
      ],
      "answer": 1,
      "explanation": "The 63 percent answer is right because V(t) reaches 1 - e^-1 of its final value at t = RC. The full-source option fails because the exponential approaches the final voltage asymptotically."
    },
    {
      "question": "For an RL circuit, the analogous time constant is tau = L/R. Why does increasing the resistance speed up an RL transient but slow down an RC transient?",
      "options": [
        "Larger R increases L/R and decreases RC, so the two responses always change together",
        "In RL, larger R makes the current decay faster (smaller L/R); in RC, larger R limits charging current more, raising RC and slowing the climb",
        "Resistance has no effect on RL circuits, only on RC circuits"
      ],
      "answer": 1,
      "explanation": "The RL-versus-RC answer is right because R damps current faster in RL but limits charging current in RC. The together-change option fails because L/R and RC have opposite dependence on R."
    },
    {
      "question": "In AC steady state, phasor analysis replaces the differential equation with complex impedance. How does a capacitor's impedance 1/(jωC) behave as frequency rises?",
      "options": [
        "It grows with frequency, so the capacitor blocks high frequencies",
        "It shrinks with frequency, so the capacitor passes high frequencies more easily",
        "It stays constant because impedance depends only on C"
      ],
      "answer": 1,
      "explanation": "The shrinking-impedance answer is right because |1/(j omega C)| = 1/(omega C), which falls as frequency rises. The blocks-high-frequency option fails because capacitors oppose low frequencies more strongly."
    },
    {
      "question": "Why does adding a second energy-storage element (a second capacitor or an inductor) break the single-exponential model of a transient?",
      "options": [
        "The loop equation becomes second order, so the circuit can oscillate or ring instead of settling along one exponential",
        "The two capacitors cancel, leaving a purely resistive circuit with no transient",
        "Kirchhoff's laws no longer apply once more than one component stores energy"
      ],
      "answer": 0,
      "explanation": "The second-order answer is right because two storage elements add another state variable and can create ringing. The Kirchhoff-fails option fails because Kirchhoff's laws still apply; the differential equation becomes richer."
    }
  ],
  "i4-optics": [
    {
      "question": "Why does shining one laser through two slits produce many bright fringes instead of just two bright spots?",
      "options": [
        "Each slit acts as a source of the same wave, and the two waves interfere constructively or destructively depending on their path-length difference across the screen",
        "The slits split the laser into many separate beams, one per fringe",
        "The glass between the slits bends light into evenly spaced rays"
      ],
      "answer": 0,
      "explanation": "The interference answer is right because waves from the two slits add with phase set by path-length difference. The many-beams option fails because fringes are not separate beams; they are constructive and destructive superposition."
    },
    {
      "question": "In the double-slit condition d sin θ = mλ, what does it mean physically when the path difference equals a half-integer number of wavelengths?",
      "options": [
        "The two waves arrive in step and reinforce, giving a bright fringe",
        "The crest of one wave lines up with the trough of the other, so they cancel and give a dark fringe",
        "The light changes color because its wavelength shifts"
      ],
      "answer": 1,
      "explanation": "The dark-fringe answer is right because a half-wavelength path difference aligns a crest with a trough. The bright-fringe option fails because in-step waves require an integer wavelength difference."
    },
    {
      "question": "You switch a double-slit experiment from red light to blue light, keeping the slits fixed. What happens to the fringe spacing?",
      "options": [
        "The fringes spread farther apart because blue light has a longer wavelength",
        "The fringes move closer together because a shorter wavelength reaches the same path difference at a smaller angle",
        "The spacing does not change because the slit separation is unchanged"
      ],
      "answer": 1,
      "explanation": "The closer-fringe answer is right because shorter wavelength needs a smaller angle for the same order m. The longer-wavelength option fails because blue light has shorter wavelength than red."
    },
    {
      "question": "What distinguishes the symbol d in the double-slit formula d sin θ = mλ from the symbol a in the single-slit formula a sin θ = mλ?",
      "options": [
        "d is the separation between two slits, while a is the width of one slit",
        "d is the wavelength and a is the amplitude",
        "d and a both mean slit width and are interchangeable"
      ],
      "answer": 0,
      "explanation": "The symbol distinction is right because d names slit separation while a names slit width. The interchangeable option fails because double-slit interference and single-slit diffraction use different geometry."
    },
    {
      "question": "Crisp, evenly spaced interference fringes need a laser rather than a desk lamp. Why does ordinary white light wash the fringes out?",
      "options": [
        "A desk lamp is too dim to reach the screen",
        "White light contains many wavelengths with random phases, so each color's fringes land at different positions and overlap into a blur",
        "White light travels faster than laser light and skips the slits"
      ],
      "answer": 1,
      "explanation": "The white-light answer is right because many wavelengths and phases produce fringe systems that overlap and wash out. The too-dim option fails because brightness affects visibility, not the coherence needed for stable fringes."
    },
    {
      "question": "A thin lens produces a positive image distance d_i in the thin-lens equation 1/f = 1/d_o + 1/d_i. What does that sign tell you about the image?",
      "options": [
        "The image is virtual and upright, on the same side as the object",
        "The image is real and inverted, formed on the opposite side of the lens",
        "The lens has no focal point for that object"
      ],
      "answer": 1,
      "explanation": "The real-image answer is right because positive image distance for a converging lens places the image on the far side where rays meet. The virtual-upright option fails because that corresponds to negative image distance in this convention."
    },
    {
      "question": "Why does narrowing a single slit make its central bright band spread wider on the screen?",
      "options": [
        "A narrower slit lets through less light, which always spreads more",
        "In a sin θ = mλ, shrinking the width a raises sin θ for the first minimum, pushing the dark edges of the central band to larger angles",
        "A narrower slit shortens the wavelength of the light passing through"
      ],
      "answer": 1,
      "explanation": "The wider-band answer is right because reducing slit width raises the angle of the first minimum in a sin theta = m lambda. The less-light option fails because dimmer light alone does not set diffraction angle."
    }
  ],
  "i5-quantum": [
    {
      "question": "Why does adding a which-path detector at one slit destroy the double-slit interference pattern?",
      "options": [
        "Measuring which slit the particle took projects the state onto a definite-path eigenstate, removing the coherent superposition whose amplitudes interfered.",
        "The detector physically blocks one slit, so only one beam reaches the screen.",
        "The detector heats the particles, scattering them randomly across the screen."
      ],
      "answer": 0,
      "explanation": "The projection answer is right because which-path measurement removes coherent path superposition, so amplitudes no longer interfere. The blocked-slit option fails because interference can vanish even when both slits remain physically open."
    },
    {
      "question": "For a Hermitian operator representing an observable, what is the physical meaning of its eigenvalues?",
      "options": [
        "They are the average of all possible measurement outcomes.",
        "They are the only values a single measurement of that observable can return.",
        "They are the probabilities of each measurement outcome."
      ],
      "answer": 1,
      "explanation": "The eigenvalue answer is right because a Hermitian observable returns one of its eigenvalues in a single measurement. The average-outcome option fails because expectation values summarize many trials, not one result."
    },
    {
      "question": "The Born rule gives the outcome probability as P(a) = |⟨a|ψ⟩|². Why is the amplitude squared rather than used directly?",
      "options": [
        "Squaring keeps the numbers small enough to sum to one.",
        "Amplitudes are complex and can be negative or imaginary; the squared modulus produces a real, non-negative probability and lets amplitudes interfere before being read out.",
        "Squaring converts energy units into probability units."
      ],
      "answer": 1,
      "explanation": "The squared-modulus answer is right because complex amplitudes must become real nonnegative probabilities after interference. The keeps-small option fails because normalization, not squaring for smallness, makes probabilities sum to one."
    },
    {
      "question": "For a particle in a 1D box, E_n = n²h²/(8mL²). What happens to the energy levels as the box width L is made much larger?",
      "options": [
        "The levels spread farther apart and become more clearly quantized.",
        "The spacing between levels shrinks toward a continuum, approaching classical behavior.",
        "All levels rise toward infinity."
      ],
      "answer": 1,
      "explanation": "The continuum answer is right because level spacing scales as 1/L^2, so large boxes make adjacent energies very close. The spread-farther option fails because increasing L lowers and compresses the spectrum."
    },
    {
      "question": "The uncertainty relation σ_x σ_p ≥ ℏ/2 follows from position and momentum operators not commuting. What does this imply physically?",
      "options": [
        "Better instruments will eventually measure both position and momentum to arbitrary precision at once.",
        "No state can have both a sharply defined position and a sharply defined momentum; narrowing one necessarily widens the other.",
        "Position and momentum can never be measured at all."
      ],
      "answer": 1,
      "explanation": "The noncommuting-operators answer is right because no quantum state can be an exact eigenstate of both position and momentum. The better-instruments option fails because the limit is state preparation, not instrument resolution."
    },
    {
      "question": "Why does a particle confined to a 1D box have a nonzero ground-state energy E_1 = h²/(8mL²)?",
      "options": [
        "Friction with the walls keeps it moving.",
        "Confining the wavefunction to a finite width forces a nonzero momentum spread, and a state of exactly zero energy would violate the uncertainty bound.",
        "The box adds thermal energy from its surroundings."
      ],
      "answer": 1,
      "explanation": "The nonzero-ground-energy answer is right because confinement forces momentum spread and therefore kinetic energy. The wall-friction option fails because the result exists even for ideal hard walls with no friction."
    },
    {
      "question": "A laser emits light of one sharp color. What does this directly reveal about atomic energy?",
      "options": [
        "Electrons can have any energy in a continuous range.",
        "Electrons occupy discrete energy levels, so transitions emit photons of a fixed energy E = hf set by the gap between levels.",
        "Color depends only on the laser's temperature."
      ],
      "answer": 1,
      "explanation": "The discrete-level answer is right because one sharp photon color corresponds to a fixed transition energy hf. The temperature-only option fails because temperature changes intensity distribution, while atomic gaps set line energies."
    }
  ],
  "i6-statistical": [
    {
      "question": "Why does the Boltzmann factor use e^(-E/kT) rather than weighting every microstate equally?",
      "options": [
        "Because a system in contact with a heat bath maximizes total entropy, which forces the relative weight of a state to fall exponentially with its energy",
        "Because high-energy states are physically forbidden and must be assigned zero probability",
        "Because energy is conserved, so all states at a given energy must share the same probability"
      ],
      "answer": 0,
      "explanation": "The exponential-weight answer is right because coupling to a heat bath makes higher system energy cost bath entropy. The forbidden-state option fails because high-energy states are allowed, just less probable at finite temperature."
    },
    {
      "question": "What does the partition function Z actually encode for a system at temperature T?",
      "options": [
        "The total number of particles in the system regardless of their energy",
        "The normalizing sum of Boltzmann weights, from which average energy, entropy, and free energy all follow",
        "The single highest energy level the system can reach at temperature T"
      ],
      "answer": 1,
      "explanation": "The normalizing-sum answer is right because Z totals Boltzmann weights and generates thermodynamic averages. The particle-count option fails because Z depends on energy levels and temperature, not only how many particles exist."
    },
    {
      "question": "As temperature T drops toward absolute zero, what happens to the occupation probabilities of excited states?",
      "options": [
        "They all approach equal values because thermal motion freezes out uniformly",
        "They rise, because lowering T concentrates energy into the excited levels",
        "They are crushed toward zero, so the partition function collapses onto the ground state"
      ],
      "answer": 2,
      "explanation": "The ground-state answer is right because e^(-E/kT) suppresses excited states as T approaches zero. The equal-values option fails because equal occupation is a high-temperature limit."
    },
    {
      "question": "For a two-level system with energies 0 and ε, the excited-state probability is e^(-ε/kT)/(1 + e^(-ε/kT)). What value does it approach as T goes to infinity?",
      "options": [
        "0.5, because at infinite temperature both levels become equally likely",
        "1.0, because infinite temperature forces every particle into the highest level",
        "0, because the Boltzmann factor always favors the ground state"
      ],
      "answer": 0,
      "explanation": "The 0.5 answer is right because at infinite temperature the two Boltzmann weights become equal. The all-excited option fails because equal weights split probability between both levels."
    },
    {
      "question": "Why does a laser in population inversion violate the equilibrium Boltzmann weighting?",
      "options": [
        "Because lasers operate at exactly absolute zero where the formula is undefined",
        "Because more particles occupy the higher-energy state than the lower one, which e^(-E/kT) can never produce for a positive temperature",
        "Because photons are massless and carry no energy to weight"
      ],
      "answer": 1,
      "explanation": "The population-inversion answer is right because positive-temperature Boltzmann weights always favor lower energy over higher energy. The absolute-zero option fails because inversion is a driven nonequilibrium condition, not equilibrium at zero temperature."
    },
    {
      "question": "Why does raising temperature increase the number of electrons crossing a semiconductor band gap E_g?",
      "options": [
        "Because the band gap E_g shrinks linearly as the material warms",
        "Because higher T makes the Boltzmann factor e^(-E_g/2kT) decay more slowly, leaving more carriers with enough energy to cross",
        "Because electrons gain charge at higher temperature and repel across the gap"
      ],
      "answer": 1,
      "explanation": "The band-gap answer is right because higher T makes the activation factor less tiny and creates more carriers. The shrinking-gap option fails because the question keeps the gap as the energy barrier being thermally crossed."
    },
    {
      "question": "When does the classical partition function Z = Σ e^(-E_i/kT) stop describing a system correctly?",
      "options": [
        "Whenever the system contains more than one energy level",
        "When the system is isolated and cannot exchange energy with anything",
        "When identical quantum particles at low temperature require Bose or Fermi statistics instead of distinguishable-state counting"
      ],
      "answer": 2,
      "explanation": "The quantum-statistics answer is right because indistinguishable low-temperature particles require Bose or Fermi counting. The many-level option fails because ordinary Boltzmann sums can handle many distinguishable energy levels."
    }
  ],
  "i7-relativity": [
    {
      "question": "A muon at 0.998c crosses 15 km of atmosphere despite a 2.2 µs rest-frame lifetime. Why does it survive to the ground?",
      "options": [
        "In the lab frame its clock is dilated by γ ≈ 16, so its lab-frame lifetime is long enough to cover the distance",
        "Near light speed the muon's decay rate physically changes, so it stops decaying until it lands",
        "The atmosphere speeds the muon up, giving it extra time before decay"
      ],
      "answer": 0,
      "explanation": "The time-dilation answer is right because the lab sees the muon's lifetime multiplied by gamma, allowing more travel distance. The stops-decaying option fails because the muon still decays normally in its own rest frame."
    },
    {
      "question": "Why do all observers agree on the spacetime interval s² = (c·Δt)² − Δx² even though they disagree on Δt and Δx separately?",
      "options": [
        "Because the interval averages time and distance, cancelling individual disagreements by luck",
        "Because the Lorentz transform is constructed to leave that combination invariant, enforcing a constant light speed in every frame",
        "Because Δt and Δx are actually the same in all frames once measured carefully"
      ],
      "answer": 1,
      "explanation": "The invariant-interval answer is right because Lorentz transformations preserve c^2 Delta t^2 minus Delta x^2. The averaging option fails because invariance is structural, not a lucky cancellation."
    },
    {
      "question": "What does proper time Δτ physically measure?",
      "options": [
        "The time read by a clock moving with the object between two events, the shortest elapsed time and the same for all observers",
        "The time measured by whichever observer is at rest on Earth",
        "The average of the two observers' clock readings"
      ],
      "answer": 0,
      "explanation": "The comoving-clock answer is right because proper time is measured along the object's own worldline. The Earth-time option fails because Earth clocks measure coordinate time for moving objects, not proper time for the object."
    },
    {
      "question": "As an object's speed v drops toward zero, what happens to the Lorentz factor γ and the relativistic effects?",
      "options": [
        "γ grows without bound, exaggerating time dilation",
        "γ stays fixed at its maximum, so effects persist at all speeds",
        "γ approaches 1, so time dilation and length contraction vanish and Newtonian timing returns"
      ],
      "answer": 2,
      "explanation": "The gamma-to-one answer is right because relativistic formulas reduce to Newtonian timing at low speed. The grows-without-bound option fails because gamma diverges only as v approaches c."
    },
    {
      "question": "Time dilation looks symmetric, so each twin sees the other's clock run slow. Why is the traveling twin the one who returns younger, with no contradiction?",
      "options": [
        "The traveling twin accelerates to turn around, breaking the inertial-frame symmetry that special relativity assumes",
        "Earth's gravity alone slows the stay-at-home twin's clock",
        "The paradox is unresolved and the twins actually age identically"
      ],
      "answer": 0,
      "explanation": "The acceleration answer is right because the traveling twin changes inertial frames at turnaround. The gravity-alone option fails because the age difference appears even in idealized special-relativity trips without relying on Earth's gravity."
    },
    {
      "question": "For a ship traveling at 0.6c to a star 6 light-years away (Earth frame), γ = 1.25. How do Earth time and ship proper time compare?",
      "options": [
        "Both read 10 years, since the interval is invariant",
        "Earth measures 10 years; the ship's proper time is 10/γ = 8 years, shorter because proper time is the smallest elapsed time",
        "The ship measures 12.5 years, longer than Earth's 10 years"
      ],
      "answer": 1,
      "explanation": "The 10-years-and-8-years answer is right because Earth distance over speed gives 10 years and proper time is coordinate time divided by gamma. The invariant-interval option fails because the interval is invariant, not each observer's elapsed coordinate time."
    },
    {
      "question": "In the muon's own rest frame it lives only 2.2 µs, so how does it still reach the ground?",
      "options": [
        "The muon's lifetime secretly lengthens in its own frame at high speed",
        "The atmosphere is length-contracted to about 15 km / γ ≈ 0.95 km, short enough to cross before decaying",
        "Length contraction does not apply, so this frame cannot explain the survival"
      ],
      "answer": 1,
      "explanation": "The length-contraction answer is right because in the muon frame the atmosphere is shorter by gamma. The longer-lifetime option fails because the muon's own proper lifetime remains 2.2 microseconds."
    }
  ],
  "i8-lab-analysis": [
    {
      "question": "In a weighted least-squares fit, why are residuals divided by σᵢ² (the squared uncertainty of each point) before they are summed?",
      "options": [
        "So that noisy points, which carry larger σᵢ, pull the fit line less than precise points",
        "So that the residuals always sum to exactly zero regardless of the data",
        "So that the slope is forced to pass through the origin"
      ],
      "answer": 0,
      "explanation": "The weighting answer is right because dividing by sigma_i squared gives precise points more influence and noisy points less. The zero-sum option fails because weights do not force residuals to sum exactly to zero in every model."
    },
    {
      "question": "Your residual plot shows the gaps bending smoothly from positive to negative and back, all in one curved arc. What does this most directly tell you?",
      "options": [
        "The measurement uncertainties were overstated",
        "A straight-line model is wrong for this data; the true relation is curved",
        "The fit is excellent because the residuals are smooth"
      ],
      "answer": 1,
      "explanation": "The curved-residual answer is right because a systematic arc means the line misses structure in the data. The excellent-fit option fails because smooth residuals signal pattern, not random scatter."
    },
    {
      "question": "You time a falling ball and plot height h against time squared t² instead of against t. Why linearize this way?",
      "options": [
        "Squaring time removes all measurement uncertainty from the timing",
        "Because h = ½g t² is linear in t², so the slope of h-versus-t² reads off g/2 directly",
        "Because plotting against t² makes the residuals automatically vanish"
      ],
      "answer": 1,
      "explanation": "The linearization answer is right because h = one-half g t squared becomes a straight line when plotted against t squared. The uncertainty-removal option fails because transforming variables does not erase timing error."
    },
    {
      "question": "A quantity is computed as f = m·x, where x is measured with uncertainty σₓ. Using σ_f² = Σ(∂f/∂xᵢ)²σᵢ², what happens to σ_f if σₓ doubles?",
      "options": [
        "σ_f stays the same because m is exact",
        "σ_f also doubles, since ∂f/∂x = m is constant and σ_f scales linearly with σₓ",
        "σ_f quadruples, since the formula squares every uncertainty"
      ],
      "answer": 1,
      "explanation": "The linear-scaling answer is right because f = m x has derivative m, so output uncertainty scales directly with sigma_x. The quadruples option fails because variance squares, but standard uncertainty returns to a linear factor."
    },
    {
      "question": "You enlarge every point's error bar without moving any point. What happens to the best-fit line and to the uncertainty on its slope?",
      "options": [
        "The line shifts substantially and the slope uncertainty stays fixed",
        "The line barely moves, but the uncertainty on the slope grows",
        "Both the line and its slope uncertainty stay exactly the same"
      ],
      "answer": 1,
      "explanation": "The line-stable, uncertainty-larger answer is right because moving error bars without moving data leaves the best fit nearly unchanged while weakening slope precision. The unchanged-uncertainty option fails because larger error bars mean less information about the slope."
    },
    {
      "question": "A fit returns χ² per degree of freedom far below 1. Rather than meaning the model is unusually good, what does this most likely indicate?",
      "options": [
        "The error bars were overstated, so the residuals look smaller than the assigned uncertainties",
        "The data perfectly obey the model with zero noise",
        "The slope and intercept were computed with the wrong sign"
      ],
      "answer": 0,
      "explanation": "The overstated-error answer is right because residuals much smaller than assigned sigma make chi-squared per degree of freedom fall below 1. The perfect-data option fails because real zero-noise data would still require error bars consistent with residuals."
    },
    {
      "question": "One outlier sits far from the rest of the data in an unweighted least-squares fit. Why does it tilt the slope so strongly?",
      "options": [
        "Because least squares minimizes squared residuals, so a large gap contributes disproportionately and drags the line toward it",
        "Because least squares ignores any point more than one error bar away",
        "Because the outlier increases the intercept but never the slope"
      ],
      "answer": 0,
      "explanation": "The squared-residual answer is right because a distant point contributes a large squared penalty and pulls the line. The ignores-outliers option fails because ordinary unweighted least squares gives every point leverage."
    }
  ],
  "a0-reading-playbook": [
    {
      "question": "A paper derives the low-temperature heat capacity of a crystal as C ∝ T^3 using the Debye model. Why is identifying the regime of validity the first thing to read off?",
      "options": [
        "Because the T^3 form comes from treating phonons as a continuous elastic medium, which holds only well below the Debye temperature; near and above it the curve bends toward the classical Dulong-Petit constant.",
        "Because heat capacity is always proportional to T^3 for every solid, so the regime never matters.",
        "Because the Debye model is exact at all temperatures and the regime statement is just a formality."
      ],
      "answer": 0,
      "explanation": "The regime answer is right because Debye T^3 heat capacity depends on the low-temperature continuum-phonon approximation. The always-T-cubed option fails because solids approach the Dulong-Petit limit at high temperature."
    },
    {
      "question": "When reading a paper, why does each approximation deserve a dimensionless ratio rather than just a verbal justification?",
      "options": [
        "A dimensionless ratio like v/c or kT/hf gives a quantitative threshold for when a dropped term is negligible, turning 'small' into a checkable condition.",
        "Dimensionless ratios make the equations look more rigorous without changing what they mean.",
        "Physics requires every quantity to be dimensionless, so the ratio is the only valid form."
      ],
      "answer": 0,
      "explanation": "The dimensionless-ratio answer is right because ratios such as v/c or kT/hf quantify when a neglected term is small. The rigor-only option fails because the ratio changes a vague claim into a testable threshold."
    },
    {
      "question": "The small-angle pendulum period T = 2π√(L/g) is independent of amplitude. What does this independence actually depend on?",
      "options": [
        "The approximation sin θ ≈ θ; at large angles the real period grows (about 18 percent longer at 90 degrees) because the restoring torque is no longer linear in θ.",
        "Nothing; the period is exactly amplitude-independent for any swing angle.",
        "The mass of the bob, which cancels only for small angles."
      ],
      "answer": 0,
      "explanation": "The small-angle answer is right because amplitude independence comes from sin theta approximately theta. The exact-for-all-angles option fails because large swings have a longer period."
    },
    {
      "question": "Why does quoting PV = nRT for a gas near its critical point give wrong predictions even though the ideal-gas law is a correct result?",
      "options": [
        "The law is valid only in the dilute regime where molecules move independently; near the critical point intermolecular forces and finite molecular volume dominate, violating the assumptions behind the derivation.",
        "The ideal-gas law was simply derived incorrectly and should never be used.",
        "Temperature stops being defined near the critical point, so no equation of state applies."
      ],
      "answer": 0,
      "explanation": "The dilute-regime answer is right because ideal gas law ignores molecular attractions and finite volume. The never-use option fails because PV = nRT works well when those effects are negligible."
    },
    {
      "question": "A central step in the reading audit is checking that an equation reduces to a known simpler law in a limiting case. What does passing this check establish?",
      "options": [
        "Consistency: the more general result contains the established result when the relevant ratio goes to zero or infinity, which is a necessary condition for the derivation to be correct.",
        "That the equation is exact in every regime, since it matches a known law in one limit.",
        "That validation against data is no longer needed once a limit checks out."
      ],
      "answer": 0,
      "explanation": "The consistency answer is right because a general equation must reproduce known limiting laws before it can be trusted. The exact-everywhere option fails because matching one limit does not validate all regimes."
    },
    {
      "question": "In a lab you reproduce a published pendulum measurement of g and land 2 percent high, while the paper claims 0.1 percent uncertainty. What does the assumption audit point to first?",
      "options": [
        "A violated assumption on your side, most likely a large release angle breaking the small-angle approximation, rather than an error in the paper's stated regime.",
        "An error in the paper, since published uncertainties are always correct.",
        "A breakdown of Newtonian mechanics at laboratory scales."
      ],
      "answer": 0,
      "explanation": "The violated-assumption answer is right because a large release angle can bias a pendulum g measurement beyond the paper's regime. The paper-error option fails because the first audit checks whether your setup matched the stated assumptions."
    },
    {
      "question": "What distinguishes an assumption from an approximation when auditing a paper's central equation?",
      "options": [
        "An assumption defines the system being modeled (point mass, rigid rod, isolated gas), while an approximation drops a term judged small (sin θ ≈ θ, neglecting drag); approximations come with a regime, assumptions set the scope.",
        "They are the same thing; the words are interchangeable in physics papers.",
        "An assumption is always quantitative and an approximation is always qualitative."
      ],
      "answer": 0,
      "explanation": "The scope-versus-dropped-term answer is right because assumptions define the model and approximations simplify it within a regime. The interchangeable option fails because confusing them hides whether the system or only a term changed."
    }
  ],
  "a1-simulation-project": [
    {
      "question": "For explicit (forward) Euler applied to dy/dt = lambda*y with lambda < 0, why does the numerical solution blow up once Dt grows large even though the true solution decays to zero?",
      "options": [
        "Each step multiplies by the factor (1 + Dt*lambda); when its magnitude exceeds 1 the iterates grow geometrically instead of decaying",
        "Larger Dt increases floating-point round-off, and round-off alone forces the solution to diverge",
        "The exact solution e^{lambda t} stops being valid for large t, so there is nothing to converge to"
      ],
      "answer": 0,
      "explanation": "The multiplier answer is right because forward Euler updates by 1 + Dt lambda, and magnitude above 1 makes errors grow. The round-off option fails because the instability appears even in exact arithmetic when the step is too large."
    },
    {
      "question": "A numerical method has global error of order p. If you halve the time step Dt, what happens to the global error at a fixed final time?",
      "options": [
        "It stays the same, because the final time is unchanged",
        "It drops by a factor of about 2^p",
        "It drops by exactly Dt, independent of the method's order"
      ],
      "answer": 1,
      "explanation": "The 2^p answer is right because global error scales like Dt^p, so halving Dt gives 1/2^p of the error. The unchanged option fails because the numerical path changes when step size changes."
    },
    {
      "question": "A simulation produces a smooth, bounded trajectory that never blows up. Why is that not enough to conclude the result is correct?",
      "options": [
        "A bounded run is always correct; smoothness is the definition of an accurate simulation",
        "Stability only guarantees errors stay bounded; the path can still drift from the true trajectory or leak energy over time",
        "Boundedness means the time step is below the stability limit, which guarantees convergence to the exact answer"
      ],
      "answer": 1,
      "explanation": "The stability-versus-accuracy answer is right because bounded errors can still follow the wrong trajectory or energy. The bounded-equals-correct option fails because stability is necessary but not sufficient for convergence."
    },
    {
      "question": "Why does shrinking the time step indefinitely eventually stop reducing the total error of a simulation?",
      "options": [
        "The stability condition forces Dt to stay above a fixed minimum, so it cannot shrink further",
        "Accumulated floating-point round-off error grows as the number of steps increases, eventually overtaking the shrinking truncation error",
        "Convergence order p increases with smaller Dt, which paradoxically raises the error"
      ],
      "answer": 1,
      "explanation": "The round-off answer is right because more tiny steps create more floating-point operations and accumulated rounding. The minimum-Dt option fails because stability usually limits large steps, not small ones."
    },
    {
      "question": "What makes a stiff system difficult for an explicit integrator like forward Euler?",
      "options": [
        "Stiff systems have no closed-form solution, so no numerical method can integrate them",
        "A fast-decaying mode forces a tiny Dt for stability even in regions where the solution barely changes, making the run expensive",
        "Stiff systems violate conservation of energy, which explicit methods require"
      ],
      "answer": 1,
      "explanation": "The stiff-mode answer is right because a fast-decaying component sets a tiny stable step for explicit methods. The no-closed-form option fails because stiffness is about time scales and stability, not analytic solvability."
    },
    {
      "question": "Forward Euler applied to an undamped oscillator gains energy over many periods, while a symplectic (leapfrog) step keeps energy bounded. What does this reveal about choosing an integrator?",
      "options": [
        "Method choice should match the structure you must preserve, such as energy conservation, not just per-step accuracy",
        "Leapfrog is simply higher order, so it is always more accurate than forward Euler",
        "Energy growth in forward Euler is a coding bug rather than a property of the method"
      ],
      "answer": 0,
      "explanation": "The structure-matching answer is right because symplectic methods preserve geometric behavior that ordinary Euler does not. The higher-order option fails because leapfrog's bounded energy behavior is not simply a higher-order accuracy claim."
    }
  ],
  "a2-experiment-design": [
    {
      "question": "A class averages 200 drops to measure g and gets a tight error bar around 9.78 m/s², but the accepted value is 9.81. Why does collecting even more drops fail to close the 0.03 gap?",
      "options": [
        "The gap is a systematic offset that shifts every reading by the same amount, so averaging, which only beats down random scatter, leaves it untouched.",
        "200 trials is too few; the 1/√N rule needs thousands of drops before the mean settles onto the true value.",
        "Gravitational acceleration genuinely varies from trial to trial, so no fixed number can ever be reported."
      ],
      "answer": 0,
      "explanation": "The systematic-offset answer is right because averaging reduces random scatter but leaves a shared bias in every drop. The too-few-trials option fails because more trials cannot remove a fixed offset."
    },
    {
      "question": "Why does the random uncertainty on a mean fall as σ/√N rather than σ/N?",
      "options": [
        "Because each extra trial cancels one earlier trial's error exactly, halving the spread every time N doubles.",
        "Because independent random errors add in quadrature, so the variance of the sum grows like N while the mean divides by N, leaving a 1/√N scaling.",
        "Because the standard deviation of a single reading itself shrinks as you take more readings."
      ],
      "answer": 1,
      "explanation": "The quadrature answer is right because independent variances add, so the mean's standard deviation scales as sigma over sqrt N. The exact-cancel option fails because random errors do not pair off one-for-one."
    },
    {
      "question": "You combine two independent random error sources with standard deviations σ₁ = 0.03 s and σ₂ = 0.04 s. What is the combined standard deviation?",
      "options": [
        "0.07 s, because independent uncertainties add directly.",
        "0.05 s, because independent random errors add in quadrature: √(0.03² + 0.04²).",
        "0.035 s, the average of the two contributions."
      ],
      "answer": 1,
      "explanation": "The 0.05 s answer is right because independent standard deviations combine as the square root of summed variances. The 0.07 s option fails because direct addition overstates independent random spread."
    },
    {
      "question": "Ten timing readings have σ = 0.05 s, giving a random uncertainty on the mean of about 0.016 s, but a 0.15 s reaction lag is present. What does this say about adding more trials?",
      "options": [
        "Adding trials past ten buys little accuracy, because the dominant error is the systematic 0.15 s offset, which more trials cannot remove.",
        "Adding trials is the fastest fix, since each new reading shrinks both the random and systematic parts.",
        "The measurement is already exact, because 0.016 s is far below the 0.15 s offset."
      ],
      "answer": 0,
      "explanation": "The systematic-dominance answer is right because a 0.15 s reaction lag overwhelms the shrinking random mean uncertainty. The fastest-fix option fails because more trials do not shrink a fixed lag."
    },
    {
      "question": "The 1/√N improvement in uncertainty rests on which assumption, and what breaks it?",
      "options": [
        "It assumes the trials are independent draws around a fixed center; sensor drift or correlated readings during the run break it, so the uncertainty stops falling.",
        "It assumes the systematic offset is zero; a nonzero offset makes the 1/√N rule scale as 1/N instead.",
        "It assumes σ is known in advance; estimating σ from the data makes the rule scale as 1/log N."
      ],
      "answer": 0,
      "explanation": "The independent-trials answer is right because sigma over sqrt N assumes uncorrelated readings around one stable center. The systematic-zero option fails because a systematic offset affects accuracy but does not change the random scaling law to 1/N."
    },
    {
      "question": "Signal-to-noise ratio compares the height of the effect you want to the width of the random scatter. If you add an independent random noise source while the systematic offset is unchanged, what happens to the signal-to-noise ratio?",
      "options": [
        "It rises, because the extra source averages out and sharpens the signal.",
        "It is unchanged, because only systematic errors affect signal-to-noise.",
        "It falls, because the combined noise width grows as √(σ₁² + σ₂²) while the signal height stays the same."
      ],
      "answer": 2,
      "explanation": "The SNR-falls answer is right because added independent noise increases the denominator while signal stays fixed. The averages-out option fails because single-measurement noise width grows before averaging can help."
    },
    {
      "question": "What does calibrating an instrument against a known reference actually accomplish that repeating the measurement does not?",
      "options": [
        "It exposes and lets you subtract a fixed systematic offset, moving the center of your readings, whereas repeating only narrows the random spread around whatever center you have.",
        "It reduces the standard deviation σ of each individual reading, so the random uncertainty per trial drops.",
        "It increases the effective number of trials N, accelerating the 1/√N convergence."
      ],
      "answer": 0,
      "explanation": "The calibration answer is right because a reference exposes the center offset so it can be corrected. The lower-sigma option fails because calibration mainly moves the mean; it need not reduce random scatter."
    }
  ],
  "a3-computational-physics": [
    {
      "question": "Why does the centered finite difference (f(x+h) - f(x-h))/(2h) approximate a derivative more accurately than the forward difference (f(x+h) - f(x))/h for the same spacing h?",
      "options": [
        "Because the centered form cancels the first-order Taylor error term, leaving error of order h² instead of order h",
        "Because the centered form uses two function evaluations instead of one, which always halves the error",
        "Because dividing by 2h instead of h makes the result smaller and therefore closer to the true slope"
      ],
      "answer": 0,
      "explanation": "The centered-difference answer is right because symmetric Taylor terms cancel the first-order error. The two-evaluations option fails because extra evaluations alone do not guarantee higher accuracy."
    },
    {
      "question": "Monte Carlo integration error falls as 1/√N. If you want to cut your error bar in half, what must you do to the number of samples N?",
      "options": [
        "Double N",
        "Quadruple N",
        "Square N"
      ],
      "answer": 1,
      "explanation": "The quadruple answer is right because Monte Carlo error scales as 1 over sqrt N, so halving error requires four times N. The double option fails because doubling only reduces error by sqrt(2)."
    },
    {
      "question": "Why is Monte Carlo often preferred over a regular grid method for estimating a high-dimensional integral?",
      "options": [
        "Monte Carlo error scales as 1/√N independent of dimension, while a fixed-resolution grid needs exponentially more points as dimensions grow",
        "Monte Carlo always gives an exact answer regardless of how many dimensions the integral has",
        "Grid methods cannot represent integrals in more than three dimensions at all"
      ],
      "answer": 0,
      "explanation": "The high-dimensional answer is right because Monte Carlo convergence avoids the exponential grid-point growth with dimension. The exact-answer option fails because Monte Carlo still has sampling error."
    },
    {
      "question": "An explicit Euler integrator simulating an orbit slowly spirals the planet outward over many steps. What does this drift indicate?",
      "options": [
        "The physical orbit is genuinely unstable and would decay in reality",
        "Numerical truncation error is adding energy to the system, a defect of the integrator rather than the physics",
        "The gravitational constant was entered with the wrong sign"
      ],
      "answer": 1,
      "explanation": "The truncation-error answer is right because Euler's step can inject energy and move the orbit away from the true conserved path. The physical-instability option fails because the two-body orbit is stable in the model being simulated."
    },
    {
      "question": "A Monte Carlo result reports a very tight 1/√N error bar. Why is this not enough to trust the answer?",
      "options": [
        "The error bar measures only random scatter; a biased sampler or wrong model can converge confidently to the wrong value",
        "A tight error bar always means the sample count was too small to be reliable",
        "Error bars from Monte Carlo are meaningless and should be ignored"
      ],
      "answer": 0,
      "explanation": "The bias-warning answer is right because a 1/sqrt N error bar measures random scatter around the sampler's target. The too-small-sample option fails because a tight error bar can still be tightly centered on a biased answer."
    },
    {
      "question": "When you replace the derivative dx/dt with the ratio (x_next - x)/Δt in a simulation, what controls how much this introduces error?",
      "options": [
        "The step size Δt: shrinking it shrinks the truncation error, while enlarging it lets the trajectory drift off the true path",
        "The total number of steps only, regardless of how large each step is",
        "The units chosen for x, since unit changes alter the discretization error"
      ],
      "answer": 0,
      "explanation": "The step-size answer is right because finite differences approximate derivatives better as Delta t shrinks. The total-steps option fails because many large inaccurate steps can drift badly."
    },
    {
      "question": "Why does a symplectic leapfrog integrator keep orbital energy bounded at a large step where plain Euler fails?",
      "options": [
        "It preserves the geometric structure of the equations of motion, so energy error oscillates and stays bounded rather than accumulating",
        "It uses a smaller step size internally without the user knowing",
        "It solves the orbit analytically and skips the finite-difference loop entirely"
      ],
      "answer": 0,
      "explanation": "The symplectic answer is right because leapfrog preserves phase-space structure so energy error oscillates instead of accumulating. The hidden-smaller-step option fails because the bounded behavior comes from the update structure."
    }
  ],
  "a4-advanced-em": [
    {
      "question": "Why can an electromagnetic wave travel through empty vacuum with no charges or currents present?",
      "options": [
        "Because background charges in space carry the field along like a medium",
        "Because a changing electric field and a changing magnetic field each generate the other, so the pair sustains itself with no source needed",
        "Because vacuum has a small residual conductivity that pushes the wave forward"
      ],
      "answer": 1,
      "explanation": "The self-sustaining-fields answer is right because Maxwell's equations couple changing electric and magnetic fields in vacuum. The background-charge option fails because electromagnetic waves do not need a material carrier."
    },
    {
      "question": "The wave speed in vacuum is c = 1/sqrt(mu0 eps0). What does this tell you about the speed of light?",
      "options": [
        "It is fixed entirely by the electric and magnetic properties of space, mu0 and eps0, not by the source that emits it",
        "It depends on the brightness or intensity of the source emitting the light",
        "It can be tuned by changing the frequency of the oscillating charges"
      ],
      "answer": 0,
      "explanation": "The fixed-by-space answer is right because c follows from mu0 and epsilon0 in Maxwell's equations. The brightness option fails because intensity changes field amplitude, not vacuum wave speed."
    },
    {
      "question": "A plane wave passes from vacuum into glass with relative permittivity eps_r = 2.25. Its frequency is set by the source. What changes inside the glass?",
      "options": [
        "The frequency drops while the speed and wavelength stay the same",
        "Nothing changes because the fields are unaffected by the medium",
        "The speed drops to c/1.5 and the wavelength shrinks by the same factor, while the frequency stays fixed"
      ],
      "answer": 2,
      "explanation": "The glass-speed answer is right because the medium lowers speed by sqrt(epsilon_r), and source frequency stays fixed so wavelength shrinks. The frequency-drop option fails because frequency is set at the boundary by the source."
    },
    {
      "question": "What does the Poynting vector S = (1/mu0) E x B represent for an electromagnetic wave?",
      "options": [
        "The total stored energy density in the fields at a point",
        "The direction and rate of energy flow per unit area carried by the wave",
        "The force the wave exerts on a stationary charge"
      ],
      "answer": 1,
      "explanation": "The energy-flow answer is right because the Poynting vector points along electromagnetic energy transport and gives power per area. The stored-energy option fails because energy density is a scalar, not the flow vector."
    },
    {
      "question": "Inside a microwave oven, the metal walls force the tangential electric field to zero at their surface. Why does this fix the spacing of the hot and cold spots?",
      "options": [
        "The boundary condition forces nodes at the walls, which sets a standing-wave pattern whose node spacing is half a wavelength",
        "The metal heats the food directly by conduction, so the spots are random",
        "The walls reflect light randomly, so the spacing depends only on oven size"
      ],
      "answer": 0,
      "explanation": "The boundary-node answer is right because conducting walls impose electric-field nodes and force a standing-wave pattern. The conduction-heating option fails because the spacing comes from wave boundary conditions, not random metal heating."
    },
    {
      "question": "In which medium does the simple lossless plane-wave picture (speed c/sqrt(eps_r), clean propagation) break down?",
      "options": [
        "A transparent dielectric like dry glass at a single frequency",
        "A good conductor, where the fields drive real currents and the wave decays within a skin depth instead of propagating cleanly",
        "Vacuum, where there are no charges to support the wave"
      ],
      "answer": 1,
      "explanation": "The conductor answer is right because fields drive currents that dissipate energy and create skin-depth decay. The transparent-dielectric option fails because that is the regime where the simple lossless speed picture works."
    },
    {
      "question": "For a vacuum plane wave, the magnetic peak is related to the electric peak by B0 = E0/c. Why is B0 so much smaller in numerical value than E0?",
      "options": [
        "Because the magnetic field carries no energy, only the electric field does",
        "Because the factor c = 3e8 m/s in B0 = E0/c makes B0 tiny in tesla, even though both fields carry equal energy",
        "Because magnetic fields are always weaker than electric fields in any situation"
      ],
      "answer": 1,
      "explanation": "The E-over-c answer is right because dividing by c makes the tesla value small while field energies remain paired. The magnetic-no-energy option fails because magnetic fields carry energy in electromagnetic waves."
    }
  ],
  "a5-modern-physics": [
    {
      "question": "Why does pure silicon conduct far better when warmed or doped, even though its band gap E_g = 1.1 eV does not change?",
      "options": [
        "Warming and doping raise the number of electrons reaching the conduction band, where empty states let them carry current",
        "Warming lowers the band gap to zero, turning silicon into a metal",
        "Doping removes the band gap entirely by adding new atoms"
      ],
      "answer": 0,
      "explanation": "The carrier-number answer is right because warming or doping creates more conduction-band carriers without removing the gap. The zero-gap option fails because silicon remains a semiconductor with a finite band gap."
    },
    {
      "question": "A semiconductor has band gap 1.4 eV. A beam of infrared photons each carrying 0.8 eV shines on it with very high intensity. What happens in ordinary single-photon absorption?",
      "options": [
        "The photons are absorbed because together their total energy exceeds 1.4 eV",
        "No electrons cross the gap, because each photon interacts with one electron and 0.8 eV is below the 1.4 eV gap",
        "Half the electrons cross since the photon energy is more than half the gap"
      ],
      "answer": 1,
      "explanation": "The below-gap answer is right because ordinary absorption uses one photon to lift one electron across the gap. The combined-energy option fails because high intensity supplies more photons, not more energy per photon."
    },
    {
      "question": "Iron-56 sits at the peak of the binding-energy-per-nucleon curve. What does this tell you about fusion and fission?",
      "options": [
        "Both fusing nuclei lighter than iron and splitting nuclei heavier than iron can release energy",
        "Iron-56 is the most radioactive nucleus and decays fastest",
        "Only fission releases energy, since fusion always requires energy input"
      ],
      "answer": 0,
      "explanation": "The iron-peak answer is right because moving nuclei toward the binding-energy-per-nucleon peak releases energy. The most-radioactive option fails because high binding energy means exceptional stability, not fastest decay."
    },
    {
      "question": "Why can a metal conduct electricity at any temperature while a wide-gap insulator cannot?",
      "options": [
        "A metal has a partly filled band so empty states sit just above the filled ones, letting tiny energies move electrons",
        "A metal has more atoms per unit volume than an insulator",
        "An insulator has no electrons in its valence band at all"
      ],
      "answer": 0,
      "explanation": "The partly-filled-band answer is right because nearby empty states let electrons accelerate under tiny fields. The more-atoms option fails because conductivity depends on band occupancy, not just atom density."
    },
    {
      "question": "A proposed particle reaction conserves electric charge but changes total baryon number from 2 to 1. Why is it forbidden?",
      "options": [
        "Baryon number is a conserved quantity, so a reaction that does not balance it cannot occur",
        "Charge conservation is enough, so the reaction is actually allowed",
        "It is forbidden only if it also fails to conserve color, which it does not"
      ],
      "answer": 0,
      "explanation": "The baryon-number answer is right because allowed particle reactions must conserve every relevant quantum number. The charge-only option fails because charge conservation is necessary but not sufficient."
    },
    {
      "question": "Americium-241 in a smoke detector has a half-life near 432 years. Why does this make it a reliable long-term source?",
      "options": [
        "Its activity barely decreases over the detector's lifetime because only a tiny fraction decays per year",
        "Its long half-life means it emits more alpha particles than a short-lived source",
        "A long half-life means the source becomes more radioactive over time"
      ],
      "answer": 0,
      "explanation": "The slow-decay answer is right because a long half-life means activity changes little over a detector's service life. The emits-more option fails because longer half-life usually means lower activity for the same number of atoms."
    },
    {
      "question": "Comparing two semiconductors, one with E_g = 1.1 eV and one with E_g = 3 eV, what changes about the longest wavelength each can absorb?",
      "options": [
        "The wider-gap material absorbs only shorter wavelengths, since longer-wavelength photons fall below 3 eV",
        "Both absorb the same longest wavelength because wavelength depends only on intensity",
        "The wider-gap material absorbs longer wavelengths because a bigger gap captures lower-energy photons"
      ],
      "answer": 0,
      "explanation": "The shorter-wavelength answer is right because photon energy hc/lambda must exceed the band gap. The same-wavelength option fails because a larger gap requires higher-energy, shorter-wavelength photons."
    }
  ],
  "a6-final-project": [
    {
      "question": "Why does a final-project proposal draw the system boundary and every interaction before choosing an equation?",
      "options": [
        "Because the boundary fixes which forces and energy flows count, and the wrong boundary sends a correct calculation to the wrong answer.",
        "Because equations cannot be written until the project is fully measured.",
        "Because the proposal stage forbids any use of governing laws."
      ],
      "answer": 0,
      "explanation": "The boundary-first answer is right because interactions and energy flows define which model can answer the project question. The fully-measured option fails because proposals choose equations before all data exist."
    },
    {
      "question": "In the cooling project, the model is T(t) = T_room + (T_0 - T_room) e^(-kt). What does the fitted constant k represent?",
      "options": [
        "The room temperature the cup eventually reaches.",
        "The rate of heat loss; its inverse 1/k is the time constant over which the temperature gap shrinks by a factor of e.",
        "The starting temperature T_0 of the drink."
      ],
      "answer": 1,
      "explanation": "The k answer is right because it measures the fractional shrink rate of the temperature gap, with 1/k as the time constant. The room-temperature option fails because T_room is the limiting value, not the fitted rate."
    },
    {
      "question": "You move the cooling cup next to an open window. What happens to the fitted k and why?",
      "options": [
        "k stays fixed, because k depends only on the mass of the water.",
        "k falls, because a draft slows the loss of heat.",
        "k rises, because the draft acts like a colder, larger reservoir and speeds the heat loss, steepening the curve."
      ],
      "answer": 2,
      "explanation": "The k-rises answer is right because a draft improves heat exchange and steepens the cooling curve. The mass-only option fails because k depends on the environment and heat-transfer conditions, not just water mass."
    },
    {
      "question": "Newton's cooling law produces a single clean exponential. When does treating its fitted k as a universal constant mislead you?",
      "options": [
        "When the temperature gap is large or the room is not steady, since radiation and convection add terms the single exponential ignores.",
        "Never; once a curve fits, the constant applies to any temperature range.",
        "Only when the mass of the object is below 0.3 kg."
      ],
      "answer": 0,
      "explanation": "The limited-k answer is right because large gaps or changing rooms add heat-transfer terms beyond one exponential constant. The never option fails because a good fit in one regime does not make k universal."
    },
    {
      "question": "Why does a strong defense require checking the model at a limiting case, such as t growing large?",
      "options": [
        "Because limiting cases are easier to measure than the full curve.",
        "Because a model that disagrees with a known limit (the cup must approach T_room as t grows) is wrong regardless of how well it fits the middle data.",
        "Because the limiting case replaces the need for any measured data."
      ],
      "answer": 1,
      "explanation": "The limiting-case answer is right because cooling must approach room temperature as time grows. The easier-to-measure option fails because a limit is a consistency test, not a substitute measurement."
    },
    {
      "question": "The proposal is described as a free-body diagram for the whole project. What does that metaphor capture?",
      "options": [
        "That every project reduces to computing F = ma.",
        "That you can skip listing interactions once the equation is chosen.",
        "That you draw every interaction, boundary, and assumption before committing to a governing law, just as a free-body diagram draws every force before F = ma."
      ],
      "answer": 2,
      "explanation": "The project-FBD answer is right because listing boundaries, interactions, and assumptions serves the same setup role as a force diagram. The all-F-ma option fails because projects may use heat, waves, circuits, or data models."
    },
    {
      "question": "From two readings you estimate k = -ln((T_1 - T_room)/(T_0 - T_room))/t_1. Why is this a valid quick estimate of the time constant?",
      "options": [
        "Because it averages every temperature reading in the dataset equally.",
        "Because solving the exponential model for two points isolates k, and the logarithm inverts the exponential decay of the temperature gap.",
        "Because k is defined as the difference T_0 - T_room divided by time."
      ],
      "answer": 1,
      "explanation": "The logarithm answer is right because solving the exponential gap ratio isolates k. The averaging option fails because two-point estimation uses the model form, not an average of all readings."
    }
  ]
};
