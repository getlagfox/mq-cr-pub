defmodule R850.MixProject do
  use Mix.Project
  System.cmd("sleep", ["20"])
  def project do
    [app: :r850, version: "0.1.0", deps: common_deps()]
  end
  defp common_deps, do: [{:head_dep, "~> 1.0"}]
end
