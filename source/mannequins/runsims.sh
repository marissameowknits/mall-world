cd /home/claude/mann3
printf '%s\n' "$@" | xargs -P 2 -I{} sh -c 'python3 sim.py o/{}_in.npz o/{}_out.npz > o/{}.log 2>&1; echo done {} >> o/sims.log'
