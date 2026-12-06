{
  description = "Foundry VTT module that tints a token's sheet in its ring colour";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs/nixos-26.05";
    # Shares Sliding Scale's release packaging script.
    sliding-scale = {
      url = "github:RossRKK/sliding-scale";
      inputs.nixpkgs.follows = "nixpkgs";
    };
  };

  outputs = { self, nixpkgs, sliding-scale }:
    let
      systems = [ "x86_64-linux" "aarch64-linux" ];
      forAllSystems = f: nixpkgs.lib.genAttrs systems (system: f nixpkgs.legacyPackages.${system});
    in
    {
      packages = forAllSystems (pkgs: {
        # Stamps the version into the manifest and zips the module for a GitHub release.
        package-release = pkgs.writeShellScriptBin "package-release" ''
          exec ${pkgs.python3.withPackages (ps: [ ps.typer ])}/bin/python3 ${sliding-scale}/scripts/package_release.py "$@"
        '';
      });

      devShells = forAllSystems (pkgs: {
        default = pkgs.mkShell { packages = [ pkgs.nodejs_24 ]; };
      });
    };
}
