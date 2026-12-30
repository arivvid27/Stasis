import { Reveal } from "./Reveal";

export function Install() {
  return (
    <section
      id="install"
      className="relative border-t border-[color:var(--color-line)] px-5 py-28 sm:px-8 sm:py-36"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal as="p" className="file-mark">
          <span className="num">//</span> FILE 07 &nbsp;·&nbsp; install
        </Reveal>

        <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div>
            <Reveal as="h2" className="display">
              One tarball.
              <br />
              <em>One command.</em>
            </Reveal>
            <Reveal as="p" delay={120} className="copy mt-8 max-w-[42ch]">
              Compiled with Nuitka, so no Python is needed on the target. The eBPF helper
              ships with it and needs libbpf, libelf, zlib and a kernel with BTF.
            </Reveal>
            <Reveal as="div" delay={220} className="mt-10 flex flex-wrap gap-3">
              <a
                href="https://github.com/arivvid27/stasis/releases/tag/v0.3.0"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <span aria-hidden>↓</span> v0.3.0 tarball
              </a>
              <a
                href="https://github.com/arivvid27/stasis/blob/main/docs/deployment.md"
                target="_blank"
                rel="noreferrer"
                className="btn"
              >
                Deployment guide <span aria-hidden>↗</span>
              </a>
            </Reveal>
          </div>

          <Reveal as="div" className="term">
            <div className="term-bar">
              <span>install.sh &nbsp;<span className="dim">· bash</span></span>
            </div>
            <pre className="term-body">
              <span className="mute"># 1. Download &amp; verify</span>
              {"\n"}<span className="prompt">$</span> curl -LO https://github.com/arivvid27/stasis/releases/download/v0.3.0/stasis-0.3.0-linux-x86_64.tar.gz
              {"\n"}<span className="prompt">$</span> curl -LO https://github.com/arivvid27/stasis/releases/download/v0.3.0/SHA256SUMS.txt
              {"\n"}<span className="prompt">$</span> sha256sum -c SHA256SUMS.txt --ignore-missing
              {"\n"}<span className="ok">stasis-0.3.0-linux-x86_64.tar.gz: OK</span>
              {"\n"}
              {"\n"}<span className="mute"># 2. Unpack &amp; install</span>
              {"\n"}<span className="prompt">$</span> tar -xzf stasis-0.3.0-linux-x86_64.tar.gz
              {"\n"}<span className="prompt">$</span> cd stasis-0.3.0-linux-x86_64
              {"\n"}<span className="prompt">$</span> sudo ./install.sh
              {"\n"}<span className="ok">+ setcap cap_bpf,cap_perfmon+ep bin/stasis-ebpf</span>
              {"\n"}<span className="ok">+ systemd unit: stasisd.service (not enabled)</span>
              {"\n"}
              {"\n"}<span className="mute"># 3. Guard an agent</span>
              {"\n"}<span className="prompt">$</span> sudoedit /etc/stasis/stasis.env
              {"\n"}<span className="mute">  STASIS_MATCH_CMD=(claude|codex|aider)</span>
              {"\n"}<span className="prompt">$</span> sudo systemctl enable --now stasisd
              {"\n"}<span className="prompt">$</span> journalctl -u stasisd -f
            </pre>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
